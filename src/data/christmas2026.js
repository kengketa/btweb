import album from './christmas2026.json'

// Christmas Wonder Park 2026 photos (issue #49). The photos are on photos.brightonedu.com,
// never in this public repo. A section's `slug` is its address here and its `folder` the
// one there; they differ for Jogger and Runner. Removing a photo: see README.md.
const { base, hero } = album
export const { sections } = album

export const ROOT = '/christmas-2026'
export const eventDate = '26 ธันวาคม 2569'
export const total = sections.reduce((n, s) => n + s.photos.length, 0)
export const christmasPaths = [ROOT, ...sections.map((s) => `${ROOT}/${s.slug}`)]

export const findSection = (slug) => sections.find((s) => s.slug === slug)
export const ofKind = (kind) => sections.filter((s) => s.kind === kind)

export const thumbUrl = (folder, id) => `${base}/${folder}/thumb/${id}.webp`
export const photoUrl = (folder, id) => `${base}/${folder}/${id}.jpg`
export const zipUrl = (folder) => `${base}/zip/brighton-christmas-2026-${folder}.zip`
export const heroPhoto = {
  thumb: thumbUrl(hero.folder, hero.id),
  medium: `${base}/covers/hero-1200.webp`, // made with the covers
  full: photoUrl(hero.folder, hero.id)
}

// a photo's id in the address: BIG_0165 <-> big-0165
export const photoKey = (id) => id.toLowerCase().replace(/_/g, '-')

// The page's title, robots and link preview. The preview picture is its cover
// (scripts/christmas-covers.mjs); the build drops index.html's copies of these tags.
export function albumHead(name, title, alt) {
  const description = 'ดูและโหลดรูปจากงานได้ฟรีที่ Brighton Language Academy'
  const image = `${base}/covers/${name}.jpg`
  const og = (property, content) => ({ property, content })
  return {
    title: `${title} - Brighton Language Academy`,
    meta: [
      { name: 'description', content: description },
      { name: 'robots', content: 'noindex, noimageindex' },
      og('og:title', title),
      og('og:description', description),
      og('og:image', image),
      og('og:image:width', '1200'),
      og('og:image:height', '630'),
      og('og:image:alt', alt),
      og('twitter:title', title),
      og('twitter:description', description),
      og('twitter:image', image)
    ]
  }
}
