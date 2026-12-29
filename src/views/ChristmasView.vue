<template>
  <div class="page">
    <section
      class="wrap grid items-center gap-5 pb-9 pt-1 md:grid-cols-[1fr_1.25fr] md:gap-10 md:pb-16 md:pt-4"
    >
      <img
        :src="hero.full"
        :srcset="`${hero.thumb} 640w, ${hero.medium} 1200w, ${hero.full} 2048w`"
        alt="เด็กๆ Class Joey ชูพู่เชียร์บนเวที"
        class="ph h-[300px] w-full rounded-[28px] object-cover md:order-2 md:h-[420px]"
        fetchpriority="high"
        height="1365"
        sizes="(min-width: 1280px) 630px, (min-width: 768px) 52vw, calc(100vw - 32px)"
        width="2048"
      />
      <div class="flex flex-col gap-5">
        <div class="flex flex-col gap-2.5">
          <h1 class="font-display text-4xl font-bold leading-[1.3] md:text-[44px] lg:text-[56px]">
            ตามหา<span class="marker ml-1 font-bold">รูปลูก</span><br />จากงานคริสต์มาส
          </h1>
          <p class="text-body md:text-lg">
            Christmas Wonder Park 2026 มีรูปให้โหลดฟรี {{ total.toLocaleString('en-US') }} รูป เลือก
            Class หรือ Level ของลูกได้เลย
          </p>
        </div>
        <div class="grid grid-cols-2 gap-2.5 md:flex">
          <router-link :to="{ hash: '#classes' }" class="btn-primary h-[52px] shadow-none md:px-8"
            >ลูกขึ้นแสดง</router-link
          >
          <router-link :to="{ hash: '#levels' }" class="btn-outline h-[52px] md:px-8"
            >ลูกแข่ง Phonics</router-link
          >
        </div>
      </div>
    </section>

    <section id="classes" class="wrap pb-10 md:pb-16">
      <h2 class="mb-4 font-display text-[26px] font-bold md:mb-6 md:text-4xl">Class of 2026</h2>
      <div class="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
        <!-- on phones the ninth class fills its own row -->
        <router-link
          v-for="s in classes"
          :key="s.slug"
          :to="`${ROOT}/${s.slug}`"
          class="lift group flex flex-col rounded-[20px] bg-white p-2 md:rounded-[28px] md:p-3 last:col-span-2 md:last:col-span-1"
        >
          <img
            :alt="`การแสดงของ ${s.label}`"
            :src="thumbUrl(s.folder, s.cover)"
            class="ph h-32 w-full rounded-[14px] object-cover group-last:h-[180px] md:h-[220px] md:rounded-[18px] md:group-last:h-[220px] lg:h-[250px] lg:group-last:h-[250px]"
            decoding="async"
            height="427"
            loading="lazy"
            width="640"
          />
          <b
            class="px-2 pb-1.5 pt-2.5 text-lg leading-[1.4] md:px-3 md:pb-2 md:pt-3.5 md:text-xl"
            >{{ s.label.replace('Class ', '') }}</b
          >
        </router-link>
      </div>
    </section>

    <section id="levels" class="bg-sunsoft py-9 md:py-16">
      <div class="wrap">
        <h2 class="font-display text-[26px] font-bold md:text-4xl">แข่ง Phonics</h2>
        <p class="mb-4 mt-0.5 text-body md:mb-6">รูปตอนแข่ง รับรางวัล และรูปหมู่ของแต่ละ Level</p>
        <div class="grid gap-2.5 sm:grid-cols-2 md:gap-4 lg:grid-cols-3">
          <router-link
            v-for="s in levels"
            :key="s.slug"
            :to="`${ROOT}/${s.slug}`"
            class="lift flex items-center gap-3.5 rounded-[20px] bg-white p-2 pr-4"
          >
            <img
              :alt="`การแข่ง Phonics ${s.label}`"
              :src="thumbUrl(s.folder, s.cover)"
              class="ph h-[66px] w-[88px] flex-none rounded-[14px] object-cover md:h-[84px] md:w-[116px]"
              decoding="async"
              height="427"
              loading="lazy"
              width="640"
            />
            <span class="flex min-w-0 flex-1 flex-col leading-[1.4]">
              <b class="text-lg">{{ s.label }}</b>
              <span class="text-sm text-muted">{{ s.sub }}</span>
            </span>
            <span class="whitespace-nowrap text-sm text-body">{{ s.photos.length }} รูป</span>
          </router-link>
        </div>
      </div>
    </section>

    <section id="others" class="wrap pb-6 pt-9 md:pt-16">
      <h2 class="mb-4 font-display text-[26px] font-bold md:mb-6 md:text-4xl">รูปอื่นๆ ในงาน</h2>
      <div class="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
        <!-- on phones the third album fills its own row -->
        <router-link
          v-for="s in others"
          :key="s.slug"
          :to="`${ROOT}/${s.slug}`"
          class="lift flex flex-col rounded-[20px] bg-white p-2 [&:nth-child(3)]:col-span-2 md:[&:nth-child(3)]:col-span-1 md:rounded-[28px] md:p-3"
        >
          <img
            :alt="s.label"
            :src="thumbUrl(s.folder, s.cover)"
            class="ph h-32 w-full rounded-[14px] object-cover md:h-[220px] md:rounded-[18px] lg:h-[250px]"
            decoding="async"
            height="427"
            loading="lazy"
            width="640"
          />
          <span class="flex flex-col px-2 pb-1.5 pt-2.5 leading-[1.4] md:px-3 md:pb-2 md:pt-3.5">
            <b class="text-lg md:text-xl">{{ s.label }}</b>
            <span class="text-sm text-muted">{{ s.photos.length }} รูป</span>
          </span>
        </router-link>
        <div
          class="col-span-2 flex flex-col gap-4 rounded-[28px] bg-brand px-6 py-[26px] text-white md:col-span-3 md:flex-row md:items-center md:justify-between md:px-9"
        >
          <div class="flex flex-col gap-2.5 md:gap-1">
            <h2 class="font-display text-2xl font-bold leading-[1.35]">
              ปีหน้าชวนลูกขึ้นเวทีด้วยกัน
            </h2>
            <p>เริ่มจากวัดระดับภาษาฟรี แล้ว teacher จะแนะนำ Class ที่เหมาะกับลูก</p>
          </div>
          <router-link
            :to="bookingLink"
            class="flex h-[52px] flex-none items-center justify-center rounded-full bg-sun font-semibold text-ink md:px-10"
            >นัดวัดระดับฟรี</router-link
          >
        </div>
      </div>
      <AlbumRemoval class="pb-9 pt-7 text-muted" message="ขอให้ลบรูปจากหน้า Christmas 2026">
        ไม่อยากให้รูปลูกอยู่หน้านี้
      </AlbumRemoval>
    </section>
  </div>
</template>

<script>
import { useHead } from '@vueuse/head'
import AlbumRemoval from '@/components/AlbumRemoval.vue'
import { albumHead, heroPhoto, ofKind, ROOT, thumbUrl, total } from '@/data/christmas2026'
import { bookingLink } from '@/data/pages'

// Christmas Wonder Park 2026 (issue #49): pick a class or a contest level to find its photos.
export default {
  name: 'ChristmasView',
  components: { AlbumRemoval },
  setup() {
    useHead(
      albumHead(
        'christmas-2026',
        'ตามหารูปลูก · Christmas Wonder Park 2026',
        'เด็กๆ บนเวทีงาน Christmas Wonder Park 2026'
      )
    )
  },
  data() {
    return {
      ROOT,
      total,
      bookingLink,
      hero: heroPhoto,
      classes: ofKind('class'),
      levels: ofKind('level'),
      others: ofKind('other')
    }
  },
  methods: { thumbUrl }
}
</script>
