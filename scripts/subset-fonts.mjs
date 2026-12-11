// Makes the web fonts the site serves (src/assets/fonts/) from the @fontsource packages,
// and their @font-face rules (src/assets/fonts.css).
//
// Every page's text needs several of these files before it can paint in its own fonts,
// so they are kept small:
// - hinting is stripped (on-screen hints that phones and Macs ignore; Google Fonts strips
//   them the same way), which halves each file;
// - the Latin files keep only the characters the site uses (LATIN below). A character
//   outside it, e.g. an accented letter in a Facebook post, is drawn by the fallback font.
// - each face declares its unicode-range, so a page downloads only the files its text needs.
//
// Run after changing a weight in FACES or a character in LATIN, and commit the results
// (the droplet builds without fonttools):
//
//   pip install fonttools brotli
//   node scripts/subset-fonts.mjs
import { execFileSync } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'

const root = new URL('..', import.meta.url).pathname
const out = `${root}src/assets/fonts`

// ASCII and the few other characters on the site: nbsp © · – — ‘ ’ “ ” … ‹ › ← ↑ → ↓ −
const LATIN =
  'U+0020-007E,U+00A0,U+00A9,U+00B7,U+2013-2014,U+2018-2019,U+201C-201D,U+2026,U+2039-203A,U+2190-2193,U+2212'
// as @fontsource/kanit declares it
const THAI = 'U+02D7,U+0303,U+0331,U+0E01-0E5B,U+200C-200D,U+25CC'

// [package, family, subsets, weight, style]
const FACES = [
  ...[300, 400, 500, 600, 700, 800].map((w) => ['kanit', 'Kanit', ['thai', 'latin'], w, 'normal']),
  ['kanit', 'Kanit', ['thai', 'latin'], 300, 'italic'],
  ...[500, 600, 700, 800].map((w) => [
    'roboto-condensed',
    'Roboto Condensed',
    ['latin'],
    w,
    'normal'
  ]),
  ['roboto-condensed', 'Roboto Condensed', ['latin'], 600, 'italic']
]

mkdirSync(out, { recursive: true })
const rules = []
for (const [pkg, family, subsets, weight, style] of FACES) {
  for (const subset of subsets) {
    const name = `${pkg}-${subset}-${weight}-${style}.woff2`
    const range = subset === 'thai' ? THAI : LATIN
    execFileSync('pyftsubset', [
      `${root}node_modules/@fontsource/${pkg}/files/${name}`,
      `--unicodes=${range}`,
      '--flavor=woff2',
      '--no-hinting',
      `--output-file=${out}/${name}`
    ])
    rules.push(`@font-face {
  font-family: '${family}';
  font-style: ${style};
  font-display: swap;
  font-weight: ${weight};
  src: url(./fonts/${name}) format('woff2');
  unicode-range: ${range};
}`)
  }
}
writeFileSync(
  `${root}src/assets/fonts.css`,
  `/* Made by scripts/subset-fonts.mjs: edit that, not this. */\n${rules.join('\n')}\n`
)
console.log(`[subset-fonts] ${rules.length} font files written to src/assets/fonts`)
