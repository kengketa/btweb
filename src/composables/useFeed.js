import { computed, ref } from 'vue'

// The Facebook feed is cached to /api/facebook-feed.json by scripts/update-feed.cjs.
// Loaded once and shared by every page that shows photos or news.
const posts = ref([])
const loaded = ref(false)
let request = null
// whether `posts` is the whole feed: a pre-rendered page may carry only the post it shows
let whole = false

const EMOJI = /\p{Extended_Pictographic}|\p{Emoji_Modifier}|\u200d|\ufe0f/gu

// The build copies the feed's photos to /images/feed/ (scripts/feed-images.mjs) and records
// each copy's srcset and size next to its src. PhotoBox looks them up here by src.
const images = new Map()
export const feedImage = (src) => images.get(src)

function imagesOf(post) {
  const att = post.attachments?.data?.[0]
  if (!att) return []
  const list = att.subattachments?.data
    ? att.subattachments.data.map((s) => s.media?.image)
    : [att.media?.image]
  return list
    .filter((image) => image?.src)
    .map((image) => {
      if (image.srcset) {
        images.set(image.src, { srcset: image.srcset, width: image.width, height: image.height })
      }
      return image.src
    })
}

function categoryOf(text) {
  if (/ตารางเรียน|ประกาศ|หยุด|ปิดทำการ/.test(text)) return 'ประกาศ'
  if (/Activity|Halloween|Camp|กิจกรรม|Art|Krathong|Chef|Fun Day|เวที/i.test(text)) return 'กิจกรรม'
  if (/คอร์ส|Combo|โปร|สมัคร/i.test(text)) return 'คอร์สเรียน'
  return 'ข่าวสาร'
}

function normalize(post) {
  const message = post.message || ''
  const lines = message
    .split('\n')
    .map((l) => l.replace(EMOJI, '').replace(/\s+/g, ' ').trim())
    .filter(Boolean)
  return {
    id: post.id,
    url: post.permalink_url,
    // a fixed time zone, so the build server and a visitor's phone print the same day
    date: new Date(post.created_time).toLocaleDateString('th-TH', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: 'Asia/Bangkok'
    }),
    title: lines[0] || 'อัลบั้มภาพจาก Brighton',
    excerpt: lines.slice(1).join(' '),
    category: categoryOf(message),
    message,
    images: imagesOf(post)
  }
}

function setPosts(data) {
  posts.value = (data?.posts || []).map(normalize).filter((p) => p.images.length)
}

// Build only (scripts/build.mjs): /news is pre-rendered with the posts in its HTML, so
// search engines read the news without running JavaScript, and a program page with the
// feed photo it shows. The page also carries the same feed (see loadShippedFeed), so the
// browser's first render matches that HTML; a program page's is just its one post
// (`partial`), and the whole feed is only fetched if a page that lists it opens.
export function primeFeed(data) {
  setPosts(data)
  loaded.value = true
  whole = !data?.partial
}

export function resetFeed() {
  images.clear()
  posts.value = []
  loaded.value = false
  request = null
  whole = false
}

// The feed a pre-rendered page ships with (see feedTag in scripts/build.mjs): inline
// JSON, or on /news a link to it. The app waits for it before taking the page over
// (src/main.js), so its first render matches the HTML.
export function loadShippedFeed() {
  const shipped = document.getElementById('bt-feed')
  if (!shipped || request) return Promise.resolve()
  const data = shipped.dataset.src
    ? fetch(shipped.dataset.src).then((r) => (r.ok ? r.json() : Promise.reject()))
    : Promise.resolve().then(() => JSON.parse(shipped.textContent))
  // if it can't be had, the page loads the feed as one opened in the app would
  request = data.then(primeFeed, () => {
    request = null
  })
  return request
}

// `all`: the page lists the whole feed (news), not just a photo from it
export function loadFeed({ all = false } = {}) {
  // other pre-rendered pages ship without the feed, matching the browser's first
  // render before its fetch returns
  if (import.meta.env.SSR) return Promise.resolve()
  if (!request || (all && !whole)) {
    whole = true
    request = fetch('/api/facebook-feed.json')
      .then((r) => (r.ok ? r.json() : { posts: [] }))
      .then(setPosts)
      .catch(() => {})
      .finally(() => {
        loaded.value = true
      })
  }
  return request
}

export function useFeed({ all = false } = {}) {
  loadFeed({ all })
  // timetables and promos are graphics, not classroom photos
  const photoPosts = computed(() =>
    posts.value.filter((p) => !['ประกาศ', 'คอร์สเรียน'].includes(p.category))
  )
  const photos = computed(() => [...new Set(photoPosts.value.flatMap((p) => p.images))])
  const photoFor = (keyword, fallbackIndex = 0) => {
    const match = keyword && photoPosts.value.find((p) => p.message.includes(keyword))
    // the remainder keeps a page that carries only its own photo (see primeFeed) on it
    return match ? match.images[0] : photos.value[fallbackIndex % photos.value.length]
  }
  return { posts, loaded, photos, photoFor }
}
