<template>
  <Teleport to="body">
    <div
      :aria-label="`${section.label} รูปที่ ${index + 1}`"
      aria-modal="true"
      class="fixed inset-0 z-[60] flex flex-col bg-[#191412] text-base text-white"
      role="dialog"
    >
      <div class="flex items-center justify-between px-3 py-2 md:py-3">
        <button
          ref="close"
          :aria-label="`ปิด กลับไปหน้า ${section.label}`"
          class="flex h-12 w-12 items-center justify-center"
          type="button"
          @click="$emit('close')"
        >
          <svg v-bind="icon"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        <span aria-live="polite">{{ section.label }} · {{ index + 1 }} / {{ count }}</span>
        <span class="w-12"></span>
      </div>

      <!-- a real <img> the visitor can press and hold to save -->
      <div
        class="min-h-0 flex-1 touch-pan-y touch-pinch-zoom"
        @touchcancel="start = null"
        @touchend="onTouchEnd"
        @touchstart.passive="onTouchStart"
      >
        <img
          :key="photo.id"
          :alt="`${section.label} รูปที่ ${index + 1} จาก ${count}`"
          :height="photo.h"
          :src="photoUrl(section.folder, photo.id)"
          :style="{
            background: `url('${thumbUrl(section.folder, photo.id)}') center / contain no-repeat`
          }"
          :width="photo.w"
          class="h-full w-full object-contain"
        />
      </div>

      <div class="mx-auto w-full max-w-[560px] px-4 pb-[calc(8px+env(safe-area-inset-bottom,0px))]">
        <div class="flex items-center justify-between py-2">
          <button
            aria-label="รูปก่อนหน้า"
            class="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#3A302B]"
            type="button"
            @click="go(-1)"
          >
            <svg v-bind="icon"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <span aria-live="polite" class="px-3 text-center text-sm leading-normal text-[#D9CEC5]">{{
            hint
          }}</span>
          <button
            aria-label="รูปถัดไป"
            class="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#3A302B]"
            type="button"
            @click="go(1)"
          >
            <svg v-bind="icon"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
        <div class="grid grid-cols-2 gap-2.5">
          <button class="btn-primary h-14 text-[17px] shadow-none" type="button" @click="onSave">
            {{ saveLabel }}
          </button>
          <a
            :href="shareUrl"
            class="btn-outline h-14 border-white text-[17px] text-white hover:bg-white hover:text-ink"
            rel="noopener"
            target="_blank"
            >แชร์ลง Facebook</a
          >
        </div>
        <AlbumRemoval
          :key="photo.id"
          :message="`ขอให้ลบรูป ${section.slug}/${photo.id}`"
          class="pt-1 text-[#D9CEC5]"
          label="ขอลบรูปนี้"
        />
      </div>
    </div>
  </Teleport>
</template>

<script>
import AlbumRemoval from './AlbumRemoval.vue'
import { useSavePhotos } from '@/composables/useSavePhotos'
import { photoKey, photoUrl, ROOT, thumbUrl } from '@/data/christmas2026'
import { SITE_URL } from '@/data/pages'
import { facebookShareUrl, inAppBrowser } from '@/utils/savePhotos'

const SWIPE = 50 // px

// One photo over its album. The album's page owns which photo that is (?photo= in the
// address): this asks it to `change` to another index or to `close`.
export default {
  name: 'PhotoViewer',
  components: { AlbumRemoval },
  props: {
    section: { type: Object, required: true },
    index: { type: Number, required: true }
  },
  emits: ['change', 'close'],
  setup: useSavePhotos,
  data() {
    return {
      start: null,
      holdHint: false,
      icon: {
        'aria-hidden': 'true',
        width: 24,
        height: 24,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        'stroke-width': 2,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round'
      }
    }
  },
  computed: {
    count() {
      return this.section.photos.length
    },
    photo() {
      return this.section.photos[this.index]
    },
    shareUrl() {
      return facebookShareUrl(
        `${SITE_URL}${ROOT}/${this.section.slug}?photo=${photoKey(this.photo.id)}`
      )
    },
    saveLabel() {
      const labels = { loading: 'กำลังโหลด…', 'tap-again': 'แตะอีกครั้ง', saved: 'บันทึกแล้ว' }
      return labels[this.status] || 'บันทึกรูปนี้'
    },
    hint() {
      if (this.holdHint) return 'กดค้างที่รูป แล้วเลือกบันทึกรูปภาพ'
      if (this.status === 'failed')
        return 'โหลดรูปไม่สำเร็จ ลองอีกครั้ง หรือกดค้างที่รูปเพื่อบันทึก'
      if (this.status === 'tap-again') return 'รูปพร้อมแล้ว แตะปุ่มอีกครั้งเพื่อบันทึก'
      return 'อยากให้เห็นรูปนี้บนโพสต์ บันทึกแล้วโพสต์เป็นรูปได้เลย'
    }
  },
  watch: {
    index() {
      this.reset()
      this.holdHint = false
      this.preloadNext()
    }
  },
  mounted() {
    // the page behind can't be scrolled, clicked or tabbed into meanwhile
    this.page = document.getElementById('app')
    this.page.inert = true
    document.documentElement.style.overflow = 'hidden'
    window.addEventListener('keydown', this.onKey)
    this.$refs.close.focus({ preventScroll: true })
    this.preloadNext()
  },
  beforeUnmount() {
    this.reset()
    this.page.inert = false
    document.documentElement.style.overflow = ''
    window.removeEventListener('keydown', this.onKey)
  },
  methods: {
    photoUrl,
    thumbUrl,
    go(step) {
      this.$emit('change', (this.index + step + this.count) % this.count)
    },
    preloadNext() {
      const next = this.section.photos[(this.index + 1) % this.count]
      new Image().src = photoUrl(this.section.folder, next.id)
    },
    onSave() {
      if (inAppBrowser()) {
        this.holdHint = true
        return
      }
      const { slug, folder } = this.section
      const { id } = this.photo
      this.save([{ url: photoUrl(folder, id), name: `brighton-christmas-2026-${slug}-${id}.jpg` }])
    },
    onKey(event) {
      if (event.key === 'Escape') this.$emit('close')
      else if (event.key === 'ArrowLeft') this.go(-1)
      else if (event.key === 'ArrowRight') this.go(1)
    },
    onTouchStart(event) {
      // two fingers, or already zoomed in: the visitor is looking closer, not swiping
      const zoomed = (window.visualViewport?.scale || 1) > 1.05
      const [touch] = event.touches
      this.start = event.touches.length > 1 || zoomed ? null : [touch.clientX, touch.clientY]
    },
    onTouchEnd(event) {
      if (!this.start) return
      const [touch] = event.changedTouches
      const x = touch.clientX - this.start[0]
      const y = touch.clientY - this.start[1]
      this.start = null
      if (Math.abs(x) > SWIPE && Math.abs(x) > Math.abs(y) * 1.5) this.go(x < 0 ? 1 : -1)
    }
  }
}
</script>
