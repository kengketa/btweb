<template>
  <div class="ph relative overflow-hidden">
    <img
      v-if="src && !failed"
      :alt="alt"
      :fetchpriority="priority ? 'high' : undefined"
      :height="image.height"
      :loading="priority || eager ? 'eager' : 'lazy'"
      :sizes="image.srcset && sizes"
      :src="src"
      :srcset="image.srcset"
      :style="{ objectPosition: position }"
      :width="image.width"
      class="absolute inset-0 h-full w-full object-cover"
      decoding="async"
      @error="failed = true"
    />
    <slot />
  </div>
</template>

<script>
import { computed } from 'vue'
import { useHead } from '@vueuse/head'
import { feedImage } from '@/composables/useFeed'

// Our own photos have WebP copies 480, 720, 960 and 1600px wide
// (scripts/responsive-images.mjs), so the browser picks the smallest that is sharp at
// `sizes`, the width the photo is shown at.
const OWN_PHOTO =
  /^\/images\/(1_home|2_about_us|3_courses|4_camp)\/[^/]+\.jpg$|^\/images\/cover-brighton\.jpg$/
const WIDTHS = [480, 720, 960, 1600]

function imageFor(src) {
  if (OWN_PHOTO.test(src)) {
    const base = src.slice(0, -'.jpg'.length)
    return { srcset: WIDTHS.map((w) => `${base}-${w}.webp ${w}w`).join(', ') }
  }
  // Facebook feed photos are copied to /images/feed/ by the build (scripts/feed-images.mjs),
  // which records their copies' widths and the photo's size in the feed
  return feedImage(src) || {}
}

export default {
  name: 'PhotoBox',
  props: {
    src: { type: String, default: '' },
    alt: { type: String, default: '' },
    position: { type: String, default: 'center' },
    // the width the photo is shown at, for each screen size: keep it in step with the CSS
    sizes: { type: String, default: '(min-width: 768px) 50vw, 100vw' },
    // the page's largest photo in the first screen (its LCP): load it straight away, ahead
    // of everything else, and preload it from <head> so the download starts with the page
    priority: { type: Boolean, default: false },
    // another photo in the first screen: load it straight away, but not ahead of the rest
    eager: { type: Boolean, default: false }
  },
  setup(props) {
    const image = computed(() => imageFor(props.src))
    if (props.priority) {
      useHead({
        link: computed(() =>
          props.src
            ? [
                {
                  rel: 'preload',
                  as: 'image',
                  href: props.src,
                  imagesrcset: image.value.srcset,
                  imagesizes: image.value.srcset ? props.sizes : undefined,
                  fetchpriority: 'high',
                  key: 'lcp-image'
                }
              ]
            : []
        )
      })
    }
    return { image }
  },
  data() {
    return { failed: false }
  },
  watch: {
    src() {
      this.failed = false
    }
  }
}
</script>
