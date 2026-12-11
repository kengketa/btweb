// Copies the Facebook feed's photos onto our own site, for scripts/build.mjs.
//
// The feed (public/api/facebook-feed.json, refreshed nightly by scripts/update-feed.cjs)
// points at Facebook's image CDN. Those links are signed and stop working after a few
// weeks, and a page showing one has to wait for the feed before it can even ask for the
// photo. So every photo the feed uses is downloaded once into public/images/feed/ as
// WebP copies 480, 720 and 960px wide (never wider than the photo itself), and the feed
// the site serves points at those copies, with their srcset and size:
//
//   { src: '/images/feed/<key>-720.webp', srcset: '…-480.webp 480w, …-720.webp 720w',
//     width: 720, height: 720 }
//
// public/images/feed/ is not committed: it is a cache kept between builds (the droplet's
// checkout keeps untracked files across deploys), so each build only downloads photos
// that are new to the feed, and copies of photos that have left the feed are deleted.
// A photo that can't be downloaded keeps its Facebook link.
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const WIDTHS = [480, 720, 960]
const QUALITY = 72
const COPY = /^[0-9a-f]{16}-\d+\.webp$/

// Facebook's links for one photo differ in their signed query, not in their path
const keyOf = (url) => createHash('sha1').update(new URL(url).pathname).digest('hex').slice(0, 16)

// the copies' widths: the standard ones narrower than the photo, then the photo's own
// width up to the largest standard one
function widthsFor(width) {
  const largest = WIDTHS[WIDTHS.length - 1]
  return [...new Set([...WIDTHS.filter((w) => w < width), Math.min(width, largest)])]
}

async function download(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(20000) })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return Buffer.from(await res.arrayBuffer())
}

// One photo: its local copies (made now if missing) as { src, srcset, width, height }
async function localize(image, dir, urlBase) {
  const key = keyOf(image.src)
  const cached = fs
    .readdirSync(dir)
    .filter((f) => f.startsWith(`${key}-`) && COPY.test(f))
    .map((f) => Number(f.slice(key.length + 1, -'.webp'.length)))
    .sort((a, b) => a - b)

  let widths = cached
  if (!widths.length) {
    const original = await download(image.src)
    const { width } = await sharp(original).metadata()
    widths = widthsFor(width)
    for (const w of widths) {
      await sharp(original)
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: QUALITY })
        .toFile(path.join(dir, `${key}-${w}.webp`))
    }
  }

  const largest = widths[widths.length - 1]
  const { width, height } = await sharp(path.join(dir, `${key}-${largest}.webp`)).metadata()
  const file = (w) => `${urlBase}/${key}-${w}.webp`
  return {
    files: widths.map((w) => `${key}-${w}.webp`),
    image: {
      src: file(largest),
      srcset: widths.map((w) => `${file(w)} ${w}w`).join(', '),
      width,
      height
    }
  }
}

// The feed as the site serves it: only the fields src/composables/useFeed.js reads, and
// every photo pointing at its local copies.
export async function localizeFeed(feed, { dir, urlBase = '/images/feed', concurrency = 6 }) {
  fs.mkdirSync(dir, { recursive: true })
  const posts = (feed?.posts || []).map((p) => {
    const att = p.attachments?.data?.[0]
    const subs = att?.subattachments?.data
    return {
      id: p.id,
      message: p.message,
      created_time: p.created_time,
      permalink_url: p.permalink_url,
      attachments: att
        ? {
            data: [
              {
                media: att.media?.image ? { image: { ...att.media.image } } : undefined,
                subattachments: subs
                  ? {
                      data: subs.map((s) => ({
                        media: s.media?.image ? { image: { ...s.media.image } } : undefined
                      }))
                    }
                  : undefined
              }
            ]
          }
        : undefined
    }
  })

  const images = posts.flatMap((p) => {
    const att = p.attachments?.data[0]
    if (!att) return []
    return [
      att.media?.image,
      ...(att.subattachments?.data || []).map((s) => s.media?.image)
    ].filter((image) => image?.src)
  })

  // the same photo can appear more than once: one download each
  const byKey = new Map()
  for (const image of images) {
    const key = keyOf(image.src)
    if (!byKey.has(key)) byKey.set(key, [])
    byKey.get(key).push(image)
  }

  const keep = new Set()
  let failed = 0
  const queue = [...byKey.values()]
  async function worker() {
    for (let same = queue.shift(); same; same = queue.shift()) {
      try {
        const { files, image: local } = await localize(same[0], dir, urlBase)
        files.forEach((f) => keep.add(f))
        same.forEach((image) => Object.assign(image, local))
      } catch (error) {
        failed += same.length
        console.warn(
          `[feed-images] keeping the Facebook link (${error.message}): ${same[0].src.slice(0, 80)}…`
        )
      }
    }
  }
  await Promise.all(Array.from({ length: concurrency }, worker))

  // copies of photos the feed no longer uses
  for (const f of fs.readdirSync(dir)) {
    if (COPY.test(f) && !keep.has(f)) fs.rmSync(path.join(dir, f))
  }

  console.log(
    `[feed-images] ${images.length - failed} of ${images.length} feed photos served from ${urlBase}`
  )
  return { last_updated: feed?.last_updated, posts }
}
