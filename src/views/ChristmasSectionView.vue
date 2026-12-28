<template>
  <div v-if="section" :key="section.slug" class="page">
    <section class="wrap flex flex-col gap-3 pb-5 md:pb-8 md:pt-4">
      <router-link
        :to="{ path: ROOT, hash: words.hash }"
        class="inline-flex min-h-11 items-center gap-1.5 self-start font-medium hover:text-brand"
      >
        <span aria-hidden="true">←</span>{{ words.back }}
      </router-link>
      <div class="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 class="font-display text-4xl font-bold leading-tight md:text-[56px]">
            {{ section.label }}
          </h1>
          <p class="mt-0.5 text-body md:mt-2">
            {{ section.sub ? `${section.sub} · ` : '' }}Christmas Wonder Park · {{ eventDate }} ·
            {{ count }} รูป
          </p>
        </div>
        <div class="flex gap-2.5">
          <a
            :href="zipUrl(section.folder)"
            class="btn-primary h-[52px] flex-1 px-6 shadow-none"
            @click="onZip"
            >{{ words.all }}</a
          >
          <button
            :aria-pressed="selecting"
            class="btn-outline h-[52px] flex-1 px-6"
            type="button"
            @click="toggleSelecting"
          >
            {{ selecting ? 'ยกเลิก' : 'เลือกหลายรูป' }}
          </button>
        </div>
      </div>
      <div
        v-if="needsBrowser"
        class="rounded-[20px] bg-sunsoft px-5 py-4 leading-[1.7]"
        role="status"
      >
        แอปนี้โหลดไฟล์ไม่ได้ แตะเมนู ⋯ แล้วเลือก<b>เปิดในเบราว์เซอร์</b>
        ถ้าอยากได้ทีละรูป แตะที่รูปแล้วกดค้างเพื่อบันทึก
        <button class="min-h-11 font-semibold underline" type="button" @click="copyLink">
          {{ copied ? 'ก๊อปลิงก์แล้ว' : 'ก๊อปลิงก์หน้านี้' }}
        </button>
      </div>
    </section>

    <!-- stays in reach under the nav while the visitor scrolls and picks -->
    <div v-if="selecting" class="wrap sticky top-[76px] z-30 pb-4 md:top-24">
      <div
        class="flex items-center justify-between gap-3 rounded-[28px] bg-ink py-2 pl-5 pr-2 text-white"
      >
        <span aria-live="polite">{{ selectHint }}</span>
        <button
          class="h-11 flex-none rounded-full bg-sun px-5 font-semibold text-ink"
          type="button"
          @click="savePicked"
        >
          {{ saveLabel }}
        </button>
      </div>
    </div>

    <!-- Every photo is here from the start (no endless scroll). Upright photos take two rows,
         and `dense` fills the gaps they leave. -->
    <ul
      class="mx-auto grid max-w-[1280px] grid-flow-dense grid-cols-2 gap-2 px-2 md:grid-cols-3 md:gap-3 md:px-10 lg:grid-cols-4 lg:px-14"
    >
      <li
        v-for="(photo, i) in section.photos"
        :key="photo.id"
        :class="photo.h > photo.w && 'row-span-2'"
        class="relative"
      >
        <span
          :class="photo.h > photo.w ? 'pt-[133.33%]' : 'pt-[66.67%]'"
          aria-hidden="true"
          class="block"
        ></span>
        <component
          :is="selecting ? 'button' : 'router-link'"
          :id="`photo-${photoKey(photo.id)}`"
          v-bind="
            selecting
              ? { type: 'button', 'aria-pressed': picked.includes(photo.id) }
              : { to: { query: { photo: photoKey(photo.id) } } }
          "
          class="absolute inset-0 block overflow-hidden rounded-2xl"
          @click="onTile(photo)"
        >
          <img
            :alt="`${section.label} รูปที่ ${i + 1} จาก ${count}`"
            :height="photo.h"
            :loading="i < 6 ? 'eager' : 'lazy'"
            :src="thumbUrl(section.folder, photo.id)"
            :width="photo.w"
            class="ph h-full w-full object-cover"
            decoding="async"
          />
          <span
            v-if="selecting"
            :class="picked.includes(photo.id) && 'border-4 border-brand'"
            aria-hidden="true"
            class="absolute inset-0 rounded-2xl"
          >
            <span
              :class="picked.includes(photo.id) ? 'bg-brand' : 'bg-ink/35'"
              class="absolute right-2 top-2 flex h-[30px] w-[30px] items-center justify-center rounded-full border-2 border-white text-sm font-semibold text-white"
              >{{ picked.includes(photo.id) ? '✓' : '' }}</span
            >
          </span>
        </component>
      </li>
    </ul>

    <section class="wrap grid gap-3 pt-8 md:grid-cols-2 md:gap-5 md:pt-14">
      <div class="flex flex-col gap-2.5 rounded-[28px] bg-sunsoft px-6 py-[26px]">
        <h2 class="font-display text-2xl font-bold leading-[1.35]">ส่งให้คนที่บ้านดูด้วยไหมคะ</h2>
        <p class="text-body">แชร์หน้านี้ให้คุณตาคุณยายเลือกโหลดรูปเองได้</p>
        <a
          :href="facebookShareUrl(pageUrl)"
          class="mt-1.5 flex h-[52px] items-center justify-center rounded-full bg-ink font-semibold text-white"
          rel="noopener"
          target="_blank"
          @click="sharePage"
          >แชร์หน้านี้</a
        >
      </div>
      <div class="flex flex-col gap-2.5 rounded-[28px] bg-brand px-6 py-[26px] text-white">
        <h2 class="font-display text-2xl font-bold leading-[1.35]">มีน้องอีกคนที่บ้านไหมคะ</h2>
        <p>วัดระดับภาษาฟรี แล้ว teacher จะแนะนำ Class ที่เหมาะกับวัย</p>
        <router-link
          :to="bookingLink"
          class="mt-1.5 flex h-[52px] items-center justify-center rounded-full bg-sun font-semibold text-ink"
          >นัดวัดระดับฟรี</router-link
        >
      </div>
    </section>
    <AlbumRemoval
      :message="`ขอให้ลบรูปจากหน้า Christmas 2026 ${section.label}`"
      class="wrap pb-9 pt-7 text-muted"
    >
      ไม่อยากให้รูปลูกอยู่หน้านี้
    </AlbumRemoval>

    <PhotoViewer
      v-if="mounted && openIndex >= 0"
      :index="openIndex"
      :section="section"
      @change="showPhoto"
      @close="closePhoto"
    />
  </div>
</template>

<script>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useHead } from '@vueuse/head'
import AlbumRemoval from '@/components/AlbumRemoval.vue'
import PhotoViewer from '@/components/PhotoViewer.vue'
import { useSavePhotos } from '@/composables/useSavePhotos'
import {
  albumHead,
  eventDate,
  findSection,
  photoKey,
  photoUrl,
  ROOT,
  thumbUrl,
  zipUrl
} from '@/data/christmas2026'
import { bookingLink, SITE_URL } from '@/data/pages'
import { chatPrefills } from '@/data/site'
import { facebookShareUrl, inAppBrowser } from '@/utils/savePhotos'

const MAX_PICKED = 20
const WORDS = {
  class: { hash: '#classes', back: 'ดู Class อื่น', all: 'โหลดทั้ง Class' },
  level: { hash: '#levels', back: 'ดู Level อื่น', all: 'โหลดทั้ง Level' },
  other: { hash: '#others', back: 'ดูรูปอื่นๆ ในงาน', all: 'โหลดทั้งหมด' }
}

// One class, contest level or other set of Christmas photos. ?photo=<id> opens that photo
// over the page; an id that isn't here (e.g. removed on request) just shows the page.
export default {
  name: 'ChristmasSectionView',
  components: { AlbumRemoval, PhotoViewer },
  setup() {
    const route = useRoute()
    const section = computed(() => findSection(route.params.slug))
    useHead(
      computed(() => {
        if (!section.value) return {}
        const { slug, label } = section.value
        const title = `${label} · Christmas Wonder Park 2026`
        return albumHead(slug, title, `รูป ${title}`)
      })
    )
    return { section, ...useSavePhotos() }
  },
  data() {
    return {
      ROOT,
      eventDate,
      bookingLink,
      // the pre-rendered page has no photo open, and the first render has to match it
      mounted: false,
      openedHere: false, // whether a tap on the grid opened the photo, so "back" closes it
      selecting: false,
      picked: [],
      full: false,
      needsBrowser: false,
      copied: false
    }
  },
  computed: {
    words() {
      return WORDS[this.section.kind]
    },
    count() {
      return this.section.photos.length
    },
    pageUrl() {
      return `${SITE_URL}${ROOT}/${this.section.slug}`
    },
    openIndex() {
      const key = this.$route.query.photo
      return key ? this.section.photos.findIndex((p) => photoKey(p.id) === key) : -1
    },
    saveLabel() {
      const labels = { loading: 'กำลังโหลด…', 'tap-again': 'แตะอีกครั้ง', saved: 'บันทึกแล้ว' }
      return labels[this.status] || 'บันทึกที่เลือก'
    },
    selectHint() {
      if (this.status === 'failed') return 'โหลดไม่สำเร็จ ลองอีกครั้ง'
      if (this.status === 'tap-again') return 'รูปพร้อมแล้ว แตะปุ่มอีกครั้ง'
      if (this.full) return `เลือกได้ครั้งละ ${MAX_PICKED} รูป`
      return this.picked.length ? `เลือกแล้ว ${this.picked.length} รูป` : 'แตะรูปที่อยากได้'
    }
  },
  watch: {
    'section.slug'() {
      this.selecting = false
      this.needsBrowser = false
      this.clearPicked()
    }
  },
  mounted() {
    this.mounted = true
  },
  methods: {
    facebookShareUrl,
    photoKey,
    thumbUrl,
    zipUrl,
    clearPicked() {
      this.picked = []
      this.full = false
      this.reset()
    },
    toggleSelecting() {
      this.clearPicked()
      // picking is pointless where nothing can be downloaded: say so before, not after
      this.needsBrowser = !this.selecting && inAppBrowser()
      this.selecting = !this.selecting && !this.needsBrowser
    },
    onTile({ id }) {
      if (!this.selecting) {
        this.openedHere = true
        return
      }
      this.reset()
      const has = this.picked.includes(id)
      this.full = !has && this.picked.length >= MAX_PICKED
      if (has) this.picked = this.picked.filter((p) => p !== id)
      else if (!this.full) this.picked = [...this.picked, id]
    },
    savePicked() {
      const { slug, folder } = this.section
      if (!this.picked.length) return
      this.save(
        this.picked.map((id) => ({
          url: photoUrl(folder, id),
          name: `brighton-christmas-2026-${slug}-${id}.jpg`
        }))
      )
    },
    onZip(event) {
      if (!inAppBrowser()) return
      event.preventDefault()
      this.needsBrowser = true
    },
    async copyLink() {
      try {
        await navigator.clipboard.writeText(this.pageUrl)
        this.copied = true
      } catch {
        // blocked: the app's own menu still opens the page in a browser
      }
    },
    // phones offer every app (LINE, Messenger…); elsewhere the link opens Facebook
    sharePage(event) {
      if (!chatPrefills || !navigator.share) return
      event.preventDefault()
      navigator.share({ title: this.section.label, url: this.pageUrl }).catch(() => {})
    },
    // swiping replaces the address, so one "back" always returns to the grid
    showPhoto(index) {
      this.$router.replace({ query: { photo: photoKey(this.section.photos[index].id) } })
    },
    async closePhoto() {
      const id = `photo-${this.$route.query.photo}`
      if (this.openedHere) this.$router.back()
      else await this.$router.replace({ query: {} })
      this.openedHere = false
      // keyboard focus returns to the photo last shown, without moving the page
      setTimeout(() => document.getElementById(id)?.focus({ preventScroll: true }), 50)
    }
  }
}
</script>
