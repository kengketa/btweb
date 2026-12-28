// Saving photos that live on another domain, where <a download> doesn't work: fetch them,
// then hand them to the phone's share sheet ("Save Image") or download them.

const ua = () => navigator.userAgent

// Facebook, Messenger, Instagram and LINE open links in a browser of their own, which
// mostly can't download; there the visitor presses and holds the photo instead.
export const inAppBrowser = () => /FBAN|FBAV|FB_IAB|Messenger|Instagram|\bLine\//i.test(ua())

// iPads say they are Macs
const isPhone = () =>
  /Android|iPhone|iPad|iPod|Mobile/i.test(ua()) ||
  (/Macintosh/.test(ua()) && navigator.maxTouchPoints > 1)

// [{ url, name }] -> [File]
export function fetchPhotos(photos) {
  return Promise.all(
    photos.map(async ({ url, name }) => {
      // A separate address per site: the browser and the CDN may hold a copy fetched for an
      // <img>, without the headers that let this site's script read it.
      const response = await fetch(`${url}?for=${window.location.hostname}`)
      if (!response.ok) throw new Error(`${url}: ${response.status}`)
      return new File([await response.blob()], name, { type: 'image/jpeg' })
    })
  )
}

// 'saved', 'cancelled', or 'tap-again' when the download outlasted the tap that asked for
// it and the phone wants a new one before it opens the share sheet
export async function saveFiles(files) {
  if (isPhone() && navigator.canShare?.({ files })) {
    try {
      await navigator.share({ files })
      return 'saved'
    } catch (error) {
      if (error.name === 'AbortError') return 'cancelled'
      if (error.name === 'NotAllowedError') return 'tap-again'
      // anything else: try a plain download
    }
  }
  for (const file of files) {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(file)
    a.download = file.name
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 60000)
    // browsers drop downloads started all at once
    if (files.length > 1) await new Promise((resolve) => setTimeout(resolve, 300))
  }
  return 'saved'
}

export const facebookShareUrl = (url) =>
  `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`
