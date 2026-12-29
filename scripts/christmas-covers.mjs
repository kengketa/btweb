// Makes the Christmas 2026 link-preview covers (what Facebook shows for a shared page):
// one photo per page with its name in large type, e.g. "Bunny Class of 2026".
//
//   node scripts/christmas-covers.mjs <photo dir>
//
// <photo dir> holds the event photos as <folder>/<id>.jpg; the covers are written to
// <photo dir>/covers/, to upload to photos.brightonedu.com/christmas-2026/covers/. They
// show children, so they never go into this (public) repo. Run by hand, only when a cover
// photo changes; needs Google Chrome (set CHROME to its path if it isn't found).
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import sharp from 'sharp'

const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const root = fileURLToPath(new URL('..', import.meta.url))
const photoDir = process.argv[2]
if (!photoDir) throw new Error('usage: node scripts/christmas-covers.mjs <photo dir>')

const { hero, sections } = JSON.parse(
  fs.readFileSync(path.join(root, 'src/data/christmas2026.json'), 'utf8')
)

// Photos are 3:2 and covers 1.91:1. How far down to crop (0 top, 100 bottom), so that no
// face is cut off or ends up under the text.
const CROP = {
  'christmas-2026': 70,
  bunny: 85,
  puppy: 60,
  walker: 30,
  'jogger-a': 30,
  'jogger-b': 10,
  'runner-a': 60,
  'runner-b': 20,
  skater: 20,
  'level-4': 50,
  'level-5': 60,
  'level-6': 40,
  schools: 60,
  speakers: 0
}

const text = (s) => {
  if (s.kind === 'class') return [s.label.replace('Class ', ''), 'Class of 2026']
  if (s.kind === 'level') return [s.label, 'Phonics Contest 2026']
  return [s.label, 'Christmas 2026']
}
const covers = [
  { name: 'christmas-2026', ...hero, text: ['ตามหารูปลูก', 'Christmas 2026'] },
  ...sections.map((s) => ({ name: s.slug, folder: s.folder, id: s.cover, text: text(s) }))
]

const fontFaces = ['thai', 'latin']
  .map((set) => {
    const file = path.join(root, `node_modules/@fontsource/kanit/files/kanit-${set}-800-normal.woff2`)
    const range = set === 'thai' ? 'U+0E00-0E7F' : 'U+0000-00FF'
    return `@font-face{font-family:Kanit;font-weight:800;src:url("${pathToFileURL(file)}");unicode-range:${range}}`
  })
  .join('')

const cover = ({ name, folder, id, text: [title, sub] }) =>
  `<section><img style="object-position:50% ${CROP[name] ?? 100}%" src="${pathToFileURL(path.resolve(photoDir, folder, `${id}.jpg`))}"><i></i><p><b>${title}</b><span>${sub}</span></p></section>`

// every cover on one tall page, so Chrome starts once; the screenshot is then cut up
const page = `<!doctype html><meta charset="utf-8">
<style>${fontFaces}
body{margin:0;width:1200px;font:800 104px/1.2 Kanit;color:#fff}
section{width:1200px;height:630px;position:relative;overflow:hidden}
img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
i{position:absolute;inset:46% 0 0;background:linear-gradient(transparent,rgb(34 28 25/.6) 45%,rgb(34 28 25/.92))}
p{position:absolute;left:0;right:0;bottom:30px;margin:0;display:flex;justify-content:center;align-items:center;gap:26px;white-space:nowrap}
b{background:#F4B63F;color:#221C19;border-radius:20px;padding:0 28px}
</style>${covers.map(cover).join('')}
<script>
// long names shrink to fit the width
document.fonts.ready.then(() => {
  for (const p of document.querySelectorAll('p')) {
    const width = () =>
      p.lastChild.getBoundingClientRect().right - p.firstChild.getBoundingClientRect().left
    for (let size = 104; width() > 1120; ) p.style.fontSize = --size + 'px'
  }
})
</script>`

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'covers-'))
const html = path.join(tmp, 'covers.html')
const png = path.join(tmp, 'covers.png')
fs.writeFileSync(html, page)
try {
  execFileSync(
    CHROME,
    [
      '--headless=new',
      '--allow-file-access-from-files',
      '--hide-scrollbars',
      '--force-device-scale-factor=1',
      '--virtual-time-budget=10000',
      `--user-data-dir=${path.join(tmp, 'profile')}`,
      `--window-size=1200,${covers.length * 630}`,
      `--screenshot=${png}`,
      pathToFileURL(html).href
    ],
    { stdio: 'ignore', timeout: 50000 }
  )
} catch (error) {
  // Chrome sometimes fails while shutting down, after the screenshot is written
  if (!fs.existsSync(png)) throw error
}
const outDir = path.join(photoDir, 'covers')
fs.mkdirSync(outDir, { recursive: true })
await Promise.all(
  covers.map(({ name }, i) =>
    sharp(png)
      .extract({ left: 0, top: i * 630, width: 1200, height: 630 })
      .jpeg({ quality: 84, mozjpeg: true })
      .toFile(path.join(outDir, `${name}.jpg`))
  )
)
// the photo at the top of /christmas-2026, at a size for phones
await sharp(path.join(photoDir, hero.folder, `${hero.id}.jpg`))
  .resize(1200)
  .webp({ quality: 78 })
  .toFile(path.join(outDir, 'hero-1200.webp'))
fs.rmSync(tmp, { recursive: true, force: true })
console.log(`${covers.length} covers written to ${outDir}`)
