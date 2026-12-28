// Production build: `npm run build [-- --outDir dir]` (scripts/deploy.sh passes --outDir).
//
// 1. Vite builds the browser bundle into outDir.
// 2. Vite builds src/entry-server.js for Node.
// 3. Every page in src/data/pages.js is rendered to <outDir><path>/index.html, so
//    search engines and AI crawlers that don't run JavaScript get the full page,
//    and visitors see it before the script loads. The browser then takes it over.
// 4. sitemap.xml and llms.txt are written from the same page list and course data.
//
// Before all that, the Facebook feed's photos are copied onto the site
// (scripts/feed-images.mjs), so pages can show them from the first paint.
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build } from 'vite'
import { localizeFeed } from './feed-images.mjs'

const root = fileURLToPath(new URL('..', import.meta.url))
const configFile = path.join(root, 'vite.config.prod.mjs')
const args = process.argv.slice(2)
const outDirArg = args.includes('--outDir') ? args[args.indexOf('--outDir') + 1] : 'dist'
const outDir = path.resolve(root, outDirArg)
// inside node_modules so the server bundle resolves vue & co. from the project
const ssrDir = path.join(root, 'node_modules/.cache/btweb-ssr')

// The Facebook feed cached by scripts/update-feed.cjs, with its photos copied into
// public/images/feed/ before Vite copies public/ into the build.
const feedSource = path.join(root, 'public/api/facebook-feed.json')
const feed = fs.existsSync(feedSource)
  ? await localizeFeed(JSON.parse(fs.readFileSync(feedSource, 'utf8')), {
      dir: path.join(root, 'public/images/feed')
    })
  : null

// ssrManifest: which CSS files each source module's styles end up in, and manifest: which
// chunks each page's view needs, so every page can carry the styles of exactly the
// components it renders and preload its own code (see pageAssets)
await build({ configFile, build: { outDir, emptyOutDir: true, ssrManifest: true, manifest: true } })
await build({
  configFile,
  build: { ssr: 'src/entry-server.js', outDir: ssrDir, emptyOutDir: true, copyPublicDir: false }
})

const {
  render,
  primeFeed,
  resetFeed,
  courses,
  contact,
  team,
  programs,
  studentsLabel,
  pagePaths,
  christmasPaths,
  SITE_URL
} = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
)

// --- pages -----------------------------------------------------------------
// The browser finds the fonts only once it has read the stylesheet, and every page's
// largest text (its title, and the body copy) waits for them. Preloading the Thai body
// and heading faces starts both downloads alongside the stylesheet instead.
const PRELOAD_FONTS = [/^kanit-thai-300-normal-.+\.woff2$/, /^kanit-thai-700-normal-.+\.woff2$/]
const assets = fs.readdirSync(path.join(outDir, 'assets'))
const fontPreloads = PRELOAD_FONTS.map((pattern) => {
  const file = assets.find((f) => pattern.test(f))
  if (!file) throw new Error(`no font matching ${pattern} in the build`)
  return `<link rel="preload" href="/assets/${file}" as="font" type="font/woff2" crossorigin>`
}).join('\n')

// Text in a fallback font wraps differently from Kanit (on Android and Linux, Thai
// fallbacks are wider), so a page painted before its fonts arrive moves when they do:
// the hero's title loses a line and the photo below it jumps up. The page stays invisible
// until its fonts are in (they are small, and the first two are preloaded), so the first
// frame anyone sees is the final layout; the timer shows it anyway if a font stalls.
// Laying the page out first starts every font its text needs, so fonts.ready waits for them.
const FONT_GATE = `<style>.fonts-wait #app{visibility:hidden}</style>
<script>
(function () {
  if (!document.fonts) return
  var root = document.documentElement
  function show() {
    root.classList.remove('fonts-wait')
  }
  root.classList.add('fonts-wait')
  setTimeout(show, 1000)
  document.addEventListener('DOMContentLoaded', function () {
    void document.body.offsetHeight
    document.fonts.ready.then(show)
  })
})()
</script>`

const template = fs
  .readFileSync(path.join(outDir, 'index.html'), 'utf8')
  .replace('</head>', `${fontPreloads}\n${FONT_GATE}\n</head>`)
if (!template.includes('<div id="app"></div>')) throw new Error('index.html has no empty #app')

// The script that takes the pre-rendered page over (it changes nothing on screen) starts
// downloading only once the page has loaded and the browser reports its first paint, so
// it never competes with the photo and fonts that paint needs. Vite's <script> tag is
// replaced by a small loader that adds it, and the page's own chunks (see pageAssets).
// A timer starts it anyway where no paint is reported (old browsers, hidden tabs).
// Until then links work as plain links; only menus and demos wait for it.
const ENTRY_SCRIPT = /<script type="module" crossorigin src="(\/assets\/[^"]+\.js)"><\/script>/
const entryJs = template.match(ENTRY_SCRIPT)?.[1]
if (!entryJs) throw new Error('index.html loads no entry script')
const loader = (chunks) => `<script>
(function () {
  var loaded = false, painted = false, started = false
  function boot() {
    if (started) return
    started = true
    var chunks = ${JSON.stringify(chunks)}
    chunks.forEach(function (href) {
      var link = document.createElement('link')
      link.rel = 'modulepreload'
      link.crossOrigin = ''
      link.href = href
      document.head.appendChild(link)
    })
    var script = document.createElement('script')
    script.type = 'module'
    script.crossOrigin = ''
    script.src = ${JSON.stringify(entryJs)}
    document.head.appendChild(script)
    var feed = document.getElementById('bt-feed')
    if (feed && feed.dataset.src) {
      var data = document.createElement('link')
      data.rel = 'preload'
      data.as = 'fetch'
      data.crossOrigin = ''
      data.href = feed.dataset.src
      document.head.appendChild(data)
    }
  }
  function ready() {
    if (loaded && painted) boot()
  }
  function onLoad() {
    loaded = true
    ready()
    setTimeout(boot, 3000)
  }
  try {
    new PerformanceObserver(function (list, observer) {
      if (!list.getEntriesByName('first-contentful-paint').length) return
      observer.disconnect()
      painted = true
      ready()
    }).observe({ type: 'paint', buffered: true })
  } catch (e) {
    painted = true
  }
  if (document.readyState === 'complete') onLoad()
  else addEventListener('load', onLoad, { once: true })
})()
</script>`

// The stylesheet is small (~16 KB compressed), so each page carries it inline instead of
// making the first paint wait for one more request. The file itself stays in the build
// for anything that still links it.
const STYLESHEET = /<link rel="stylesheet"[^>]* href="(\/assets\/[^"]+\.css)">/
const entryCss = template.match(STYLESHEET)?.[1]
if (!entryCss) throw new Error('index.html links no stylesheet')
const readAsset = (href) => fs.readFileSync(path.join(outDir, href), 'utf8')
const readManifest = (name) =>
  JSON.parse(fs.readFileSync(path.join(outDir, '.vite', name), 'utf8'))
const ssrManifest = readManifest('ssr-manifest.json')
const manifest = readManifest('manifest.json')
fs.rmSync(path.join(outDir, '.vite'), { recursive: true, force: true })

// a chunk and the chunks it imports statically (not the ones it loads on demand)
function chunksOf(id, found = new Set()) {
  const chunk = manifest[id]
  if (!chunk || found.has(chunk.file) || chunk.isEntry) return found
  found.add(chunk.file)
  for (const dep of chunk.imports || []) chunksOf(dep, found)
  return found
}

// The feed as the site serves it (photos pointing at their local copies). /news, and the
// program pages whose photo comes from the feed, are rendered with it and carry the same
// data for the browser to start from (see feedTag). The version in /news's link to it
// keeps a browser from pairing this build's page with an older cached copy.
const FEED_URL = '/api/facebook-feed.json'
let feedVersion = ''
if (feed) {
  const json = JSON.stringify(feed)
  fs.writeFileSync(path.join(outDir, FEED_URL), json)
  feedVersion = createHash('sha1').update(json).digest('hex').slice(0, 10)
}
const FEED_PAGES = new Set(['/news', ...programs.filter((p) => !p.photo).map((p) => p.path)])
// inside a <script>, "<" is escaped so no post text can close the tag
const inlineJson = (data) => JSON.stringify(data).replace(/</g, '\\u003c')

// The CSS of every component the page rendered, inline, and its view's chunks, for the
// loader to preload with the main script: the browser would otherwise only discover them
// once that script has run. Components hydrated later (see HomeView) keep their chunks
// for when they're needed.
function pageAssets(modules) {
  const css = new Set([entryCss])
  const preload = new Set()
  for (const id of modules) {
    for (const file of ssrManifest[id] || []) if (file.endsWith('.css')) css.add(file)
    if (id.startsWith('src/views/')) chunksOf(id).forEach((file) => preload.add(file))
  }
  // A disabled <link> to each inlined file is never downloaded, but tells Vite's chunk loader
  // (which looks for one before loading a chunk's CSS) that the styles are already here.
  const loaded = [...css].map((href) => `<link rel="stylesheet" href="${href}" disabled>`)
  return {
    style: `<style>${[...css].map(readAsset).join('\n')}</style>\n${loaded.join('\n')}`,
    script: loader([...preload].map((file) => `/${file}`))
  }
}

// A program page shows one photo from the feed, so it carries just the post with that
// photo (see primeFeed in src/composables/useFeed.js) rather than the whole feed.
function feedFor(url, html) {
  for (const post of feed.posts) {
    const att = post.attachments?.data[0]
    const images = [att?.media?.image, ...(att?.subattachments?.data || []).map((s) => s.media?.image)]
    const shown = images.find((image) => image?.src && html.includes(`src="${image.src}"`))
    if (shown) {
      const only = { ...post, attachments: { data: [{ media: { image: shown } }] } }
      return { partial: true, last_updated: feed.last_updated, posts: [only] }
    }
  }
  return feed
}

// index.html carries the site's own link preview (og:* and twitter:*). A page that sets one
// of those itself replaces the site's, since Facebook would otherwise use the first it meets.
function withoutTagsOf(headTags, html) {
  const own = [...headTags.matchAll(/<meta property="((?:og|twitter):[^"]+)"/g)].map((m) => m[1])
  return own.reduce(
    (page, name) => page.replace(new RegExp(`\\s*<meta content="[^"]*" property="${name}" />`), ''),
    html
  )
}

// `album`: the Christmas photo pages. Their address says which photo is open (?photo=…), and
// Facebook sends people to a page's og:url / canonical, which would drop it. These pages are
// noindex, so they go without either.
async function renderPage(url, file, { album = false } = {}) {
  const withFeed = feed && FEED_PAGES.has(url)
  if (withFeed) primeFeed(feed)
  try {
    const { html, headTags: allTags, modules, path: rendered } = await render(url)
    const headTags = album
      ? allTags.replace(/<meta property="og:url"[^>]*>|<link rel="canonical"[^>]*>/g, '')
      : allTags
    if (rendered !== url) throw new Error(`${url} redirected to ${rendered} while pre-rendering`)
    // The data the page was rendered from, for the app to start from (loadShippedFeed in
    // src/composables/useFeed.js): JSON the browser doesn't run, at the end of the page so
    // it never holds up the content. /news, whose posts are all in its HTML already, links
    // to the feed instead, which the loader fetches alongside the app's script.
    const feedTag = !withFeed
      ? ''
      : url === '/news'
        ? `<script type="application/json" id="bt-feed" data-src="${FEED_URL}?v=${feedVersion}"></script>\n`
        : `<script type="application/json" id="bt-feed">${inlineJson(feedFor(url, html))}</script>\n`
    const { style, script } = pageAssets(modules)
    const page = withoutTagsOf(headTags, template)
      .replace(STYLESHEET, () => style)
      .replace(ENTRY_SCRIPT, '')
      .replace('</head>', () => `${headTags}\n${script}\n</head>`)
      .replace('<div id="app"></div>', () => `<div id="app">${html}</div>`)
      .replace('</body>', () => `${feedTag}</body>`)
    fs.mkdirSync(path.dirname(file), { recursive: true })
    fs.writeFileSync(file, page)
  } finally {
    if (withFeed) resetFeed()
  }
}

for (const url of pagePaths) await renderPage(url, path.join(outDir, url, 'index.html'))

// The Christmas 2026 photo pages: noindex, so not in pagePaths (sitemap.xml, llms.txt)
for (const url of christmasPaths)
  await renderPage(url, path.join(outDir, url, 'index.html'), { album: true })

// /christmas, the short address: a static redirect, with the album's link preview
const [albumUrl] = christmasPaths
const albumPreview = fs
  .readFileSync(path.join(outDir, albumUrl, 'index.html'), 'utf8')
  .match(/<title>.*?<\/title>|<meta property="(?:og|twitter):[^>]*>/g)
fs.mkdirSync(path.join(outDir, 'christmas'), { recursive: true })
fs.writeFileSync(
  path.join(outDir, 'christmas/index.html'),
  `<!doctype html>
<html lang="th">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex, noimageindex">
<meta http-equiv="refresh" content="0; url=${albumUrl}">
<link rel="canonical" href="${SITE_URL}${albumUrl}">
${albumPreview.join('\n')}
</head>
<body><a href="${albumUrl}">ดูรูป Christmas Wonder Park 2026</a></body>
</html>
`
)

// 404.html: the not-found page, for nginx to serve (with a 404 status) at any address
// that has no file. Not in the sitemap.
await renderPage('/404', path.join(outDir, '404.html'))

// --- sitemap.xml -----------------------------------------------------------
fs.writeFileSync(
  path.join(outDir, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pagePaths.map((p) => `  <url><loc>${SITE_URL}${p}</loc></url>`).join('\n')}
</urlset>
`
)

// --- llms.txt (https://llmstxt.org): a plain summary for AI assistants -----------
const { days, opens, closes } = contact.openingHours
const link = (p) => `${SITE_URL}${p}`
fs.writeFileSync(
  path.join(outDir, 'llms.txt'),
  `# Brighton Language Academy (โรงเรียนสอนภาษา ไบรท์ตัน)

> English language school for children in Phayao, Thailand. Classes are taught live by native English-speaking teachers using Oxford University Press and Jolly Phonics curricula, from kindergarten to secondary school, plus private lessons. Every child starts with a free placement test (CEFR) so they join a group at their level.
>
> Brighton also runs an English holiday camp (Kindy Fun Camp) every school break, partners with schools on their English Program (EP), Intensive English Program (IEP) and Mini English Program (MEP) bilingual classrooms and tutors their students, and has about ${team.foreignTeachers} foreign teachers teaching in ${team.schools} schools across Phayao. It is a language school, not an MEP/EP or international school.
>
> โรงเรียนสอนภาษาอังกฤษสำหรับเด็ก ใจกลางเมืองพะเยา สอนโดยครูเจ้าของภาษา หลักสูตร Oxford และ Jolly Phonics ตั้งแต่อนุบาลถึงมัธยม และคอร์สส่วนตัว วัดระดับภาษาฟรีก่อนเริ่มเรียน

- Address / ที่อยู่: ${contact.address.join(' ')}, Thailand
- Phone / โทร: ${contact.phone}
- Opening hours / เวลาทำการ: ${days.length === 7 ? 'Every day' : `${days[0]}–${days[days.length - 1]}`} ${opens}–${closes} (${contact.hours})
- Facebook: ${contact.facebook}
- Book a free placement test / นัดวัดระดับภาษาฟรี: ${link('/contact')}

## About / เกี่ยวกับเรา

- Teaching children in Phayao for ${team.years} years, with ${studentsLabel} students so far, starting from age 3.
- Founded by a Phayao local who learned English by rote at school without being able to use it, then spent 5 years in Australia (language school, then a master's degree) before coming home to teach the way that finally worked: use the language, not just memorise it.
- Classroom approach: a "Can Do Attitude" room where mistakes are welcome, Active Learning through games, arts and crafts, and lessons structured as warm-up, content in short parts, and wrap-up.
- Teachers of Brighton's own classes speak English as their first language, have an education background, and are trained by Brighton.
- Children are placed by a placement test, assessed through the year on reading, writing, listening, class participation and vocabulary, and sit a level-up test each year.
- Many students started at age 3 and went on to well-known international schools and universities; one scored 8.0 in IELTS.
- Brighton runs Mini English Program (MEP) classrooms for ${team.schools} schools in Phayao: recruiting, placing and training teachers, and handling progress tracking, report cards and portfolios.

## Courses / หลักสูตร

${courses
  .map((c) => `- [${c.name}](${link(`/courses/${c.slug}`)}): ${c.tag}, ${c.age} ${c.ageUnit}. ${c.desc}`)
  .join('\n')}

## Programs

${programs.map((p) => `- [${p.label}](${link(p.path)}): ${p.card}. ${p.english.text}`).join('\n')}

## Pages

- [Home / หน้าแรก](${link('/')}): overview, courses, parent reviews
- [About / เกี่ยวกับเรา](${link('/about')}): the founder's story, how teachers are chosen and trained, teaching approach, a student success story, team culture and plans
- [Courses / หลักสูตร](${link('/courses')}): all courses by age group
- [Hall of Fame / ผลสอบของนักเรียน](${link('/hall-of-fame')}): students' real test results — IELTS Academic overall 7.0–7.5 (CEFR C1) and Oxford Placement Test for Young Learners at B1 and above
- [Student reports for parents / ดูผลการเรียน](${link('/results')}): how parents use the Student Progress parent app in the LINE account ${contact.lineName} (${contact.line}): add their child with the child's ID card number and the phone number given to the school, then see the monthly report (skills chart against the class average, assessment history, teacher comments), the remaining class credit and its history, and pay invoices by PromptPay QR
- [News / ข่าวสารและกิจกรรม](${link('/news')}): announcements and class activities from the school's Facebook page
- [Contact & free placement test / ติดต่อและนัดวัดระดับ](${link('/contact')}): booking form, phone, map

## Optional

- [Privacy Policy](${link('/privacy-policy')})
`
)

fs.rmSync(ssrDir, { recursive: true, force: true })
console.log(`[build] ${pagePaths.length + christmasPaths.length} pages pre-rendered into ${path.relative(root, outDir) || '.'}`)
