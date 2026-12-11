<template>
  <div class="page">
    <section class="wrap pb-6 pt-10 md:pb-8 md:pt-16">
      <SectionHead
        :level="1"
        eyebrow="404"
        icon="route"
        sub="ลิงก์นี้อาจเปลี่ยนไปแล้ว หรือพิมพ์ที่อยู่ผิด ลองเลือกจากหน้าด้านล่างนี้ได้เลย"
        title="ไม่พบหน้านี้"
        tone="brand"
      />
    </section>

    <section class="wrap grid grid-cols-1 gap-3 pb-24 md:grid-cols-3 md:gap-5">
      <BentoCard icon="sparkle" sub="หน้าแรกของ Brighton" title="หน้าแรก" to="/" tone="sun" />
      <BentoCard
        icon="book"
        sub="English Level, Phonics, 4 Skills และ Private"
        title="หลักสูตรทั้งหมด"
        to="/courses"
        tone="white"
      />
      <BentoCard
        icon="phone"
        sub="สอบถามหรือนัดวัดระดับภาษาฟรี"
        title="ติดต่อเรา"
        to="/contact"
        tone="white"
      />
    </section>
  </div>
</template>

<script>
import { useHead } from '@vueuse/head'
import BentoCard from '@/components/BentoCard.vue'
import SectionHead from '@/components/SectionHead.vue'

// Shown for any address the site doesn't have. The build writes it to 404.html, which
// nginx serves with a real 404 status, so search engines drop dead links instead of
// treating them as copies of the home page.
export default {
  name: 'NotFoundView',
  components: { BentoCard, SectionHead },
  setup() {
    useHead({
      title: 'ไม่พบหน้านี้ - Brighton Language Academy',
      meta: [{ name: 'robots', content: 'noindex' }]
    })
  }
}
</script>
