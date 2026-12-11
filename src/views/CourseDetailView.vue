<template>
  <!-- keyed by course: moving from one course straight to another reuses this page, so
       without a key its scroll-in animations (v-reveal, count-ups) would not play again -->
  <div v-if="course" :key="course.slug" class="page">
    <section class="wrap pb-12 pt-8 md:pb-16 md:pt-10">
      <div class="mb-7 text-sm text-muted md:mb-9">
        <router-link class="hover:text-brand" to="/courses">หลักสูตร</router-link>
        <span class="mx-2">/</span>
        <b class="text-ink">{{ course.name }}</b>
      </div>
      <div class="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <div class="flex flex-col gap-3 md:gap-5">
          <span class="self-start rounded-full bg-sun px-3.5 py-1.5 text-sm font-semibold">
            {{ course.tag }} ·
            {{ course.ageUnit === 'ปี' ? `อายุ ${course.age} ปี` : course.ageUnit }}
          </span>
          <h1
            class="font-condensed text-[40px] font-bold leading-[1.1] md:text-[56px] xl:text-[68px]"
          >
            {{ course.name }}
          </h1>
          <p class="font-display text-xl font-medium leading-[1.55] text-brand md:text-2xl">
            {{ course.tagline }}
          </p>
          <p class="text-base leading-[1.8] text-muted md:text-[17px]">{{ course.desc }}</p>
        </div>
        <div class="relative">
          <PhotoBox
            :alt="course.name"
            :src="course.photo"
            class="h-[260px] rounded-3xl md:h-[380px] md:rounded-[28px]"
            priority
            sizes="(min-width: 1280px) 530px, (min-width: 1024px) calc(48vw - 80px), (min-width: 768px) calc(100vw - 80px), calc(100vw - 32px)"
          />
          <div
            class="absolute -right-2 -top-3 h-14 w-14 rounded-lg bg-brand md:-right-4 md:-top-4 md:h-[72px] md:w-[72px]"
          ></div>
        </div>
      </div>
    </section>

    <!-- the course as bento cards beside a sticky facts card (issue #33) -->
    <section
      class="wrap grid grid-cols-1 items-start gap-3 pb-16 md:gap-5 md:pb-[104px] lg:grid-cols-12"
    >
      <div v-reveal="{ stagger: 80 }" class="flex min-w-0 flex-col gap-3 md:gap-5 lg:col-span-8">
        <BentoCard :level="2" icon="checkCircle" title="สิ่งที่ลูกจะได้เรียน">
          <!-- the points tick in one after another -->
          <ul v-reveal="{ stagger: 160, delay: 150 }" class="grid gap-x-7 gap-y-4 sm:grid-cols-2">
            <li v-for="[title, text] in course.points" :key="title" class="flex items-start gap-3">
              <BentoIcon class="tick-pop mt-0.5 h-6 w-6 flex-none text-brand" name="checkCircle" />
              <span class="text-[15px] leading-[1.7] text-muted"
                ><b class="text-ink">{{ title }}</b> — {{ text }}</span
              >
            </li>
          </ul>
        </BentoCard>

        <BentoCard
          v-if="course.levels"
          :level="2"
          :tag="`${course.levels.items.length} ขั้น`"
          :title="course.levels.heading"
          icon="route"
          tone="paper"
        >
          <!-- a study-plan path: numbered nodes joined by one line. As it scrolls in, the
               line draws downward in yellow and each step pops in as the line reaches it -->
          <div class="relative">
            <span
              aria-hidden="true"
              class="absolute bottom-5 left-[17px] top-5 w-0.5 bg-brand/15"
            ></span>
            <span
              v-reveal="{ variant: 'grow', delay: 150 }"
              :style="{ '--grow-duration': `${course.levels.items.length * 320 + 300}ms` }"
              aria-hidden="true"
              class="absolute bottom-5 left-[17px] top-5 w-0.5 bg-sun/70"
            ></span>
            <ol
              v-reveal.together="{ stagger: 320, delay: 150 }"
              class="relative flex flex-col gap-5"
            >
              <li
                v-for="([title, text, steps], i) in course.levels.items"
                :key="title"
                class="relative flex gap-4"
              >
                <span
                  class="tick-pop flex h-9 w-9 flex-none items-center justify-center rounded-full bg-sun font-condensed text-sm font-bold text-ink ring-4 ring-paper"
                  >{{ i + 1 }}</span
                >
                <span class="flex min-w-0 flex-col gap-1 pt-1">
                  <b class="text-[17px] text-ink">{{ title }}</b>
                  <span class="text-[15px] leading-[1.7] text-body">{{ text }}</span>
                  <!-- the levels this step covers, in order, like the chart on the home page -->
                  <span v-if="steps" class="mt-1.5 flex flex-wrap items-center gap-1">
                    <template v-for="(step, j) in steps" :key="step">
                      <span
                        class="rounded-full bg-white px-2.5 py-0.5 font-condensed text-[13px] font-semibold text-ink ring-1 ring-line2"
                        >{{ step }}</span
                      >
                      <span
                        v-if="j < steps.length - 1"
                        aria-hidden="true"
                        class="text-[11px] text-muted"
                        >›</span
                      >
                    </template>
                  </span>
                </span>
              </li>
            </ol>
          </div>
        </BentoCard>

        <BentoCard
          :level="2"
          icon="calendar"
          sub="Active Learning ผ่านเกม งานศิลปะ และงานประดิษฐ์ ไม่ใช่การท่องจำ"
          title="หนึ่งคาบเรียนที่ Brighton"
          tone="sun"
        >
          <!-- the four lesson steps as a timeline: down on phones, across from sm up. As it
               scrolls in, the line draws itself and each step pops in as the line reaches it -->
          <div class="relative">
            <span
              aria-hidden="true"
              class="absolute bottom-5 left-[17px] top-5 w-0.5 bg-ink/15 sm:bottom-auto sm:left-[18px] sm:right-[calc(25%_-_27px)] sm:top-[17px] sm:h-0.5 sm:w-auto"
            ></span>
            <span
              v-reveal="{ variant: 'grow', delay: 150 }"
              aria-hidden="true"
              class="absolute bottom-5 left-[17px] top-5 w-0.5 bg-ink/55 [--grow-duration:1500ms] sm:bottom-auto sm:left-[18px] sm:right-[calc(25%_-_27px)] sm:top-[17px] sm:h-0.5 sm:w-auto sm:[--grow-from:0_1] sm:[--grow-origin:left]"
            ></span>
            <ol
              v-reveal.together="{ stagger: 380, delay: 150 }"
              class="relative grid gap-4 sm:grid-cols-4 sm:gap-3"
            >
              <li
                v-for="([name, text], i) in steps"
                :key="name"
                class="relative flex gap-3.5 sm:flex-col sm:gap-3"
              >
                <span
                  :class="i === steps.length - 1 ? 'bg-ink text-sun' : 'bg-white text-ink'"
                  class="tick-pop flex h-9 w-9 flex-none items-center justify-center rounded-full font-condensed text-sm font-bold ring-4 ring-sunsoft"
                  >0{{ i + 1 }}</span
                >
                <span class="flex min-w-0 flex-col gap-1 pt-1 sm:pt-0">
                  <b class="font-condensed text-lg font-semibold">{{ name }}</b>
                  <span class="text-sm leading-[1.6] text-body">{{ text }}</span>
                </span>
              </li>
            </ol>
          </div>
        </BentoCard>

        <BentoCard :level="2" icon="help" title="คำถามที่พบบ่อย">
          <FaqList :key="course.slug" :faqs="faqs" heading="" />
        </BentoCard>
      </div>

      <BentoCard
        v-reveal
        class="lg:sticky lg:top-28 lg:col-span-4"
        icon="book"
        :level="2"
        title="ข้อมูลหลักสูตร"
        tone="paper"
      >
        <dl class="in-cascade flex flex-col gap-3 text-[15px]">
          <div
            v-for="([k, v], fi) in facts"
            :key="k"
            :style="{ '--i': fi }"
            class="flex items-center justify-between gap-3"
          >
            <dt class="text-muted">{{ k }}</dt>
            <dd class="rounded-full bg-white px-3.5 py-1.5 text-right text-[14px] font-semibold">
              {{ v }}
            </dd>
          </div>
        </dl>
        <div class="mt-6 flex flex-col gap-3">
          <router-link class="btn-primary h-14 text-base shadow-none" to="/contact"
            >นัดวัดระดับฟรี →</router-link
          >
          <a :href="contact.tel" class="btn-outline h-[52px] bg-white text-[15px]"
            >โทร {{ contact.phone }}</a
          >
        </div>
        <template #foot>
          <span class="block font-medium text-ink"
            >วัดระดับภาษาฟรีตามกรอบ CEFR ก่อนเริ่มเรียนทุกคอร์ส</span
          >
          {{ contact.hours }}
        </template>
      </BentoCard>
    </section>

    <section class="wrap pb-12 md:pb-[104px]">
      <SectionHead v-reveal class="mb-5 md:mb-10" icon="book" title="หลักสูตรอื่นๆ" tone="sun" />
      <!-- each card reads top to bottom: the course photo, who it's for (in words, the same
           line the Home cards use), the name, what it is, and the link -->
      <div v-reveal="{ stagger: 80 }" class="grid grid-cols-1 gap-3 sm:grid-cols-3 md:gap-5">
        <router-link
          v-for="c in others"
          :key="c.slug"
          :to="`/courses/${c.slug}`"
          class="lift group flex min-w-0 flex-col overflow-hidden rounded-[28px] border border-line bg-white"
        >
          <PhotoBox
            :alt="c.name"
            :src="c.photo"
            class="in-zoom aspect-[16/10] w-full"
            sizes="(min-width: 640px) 33vw, 100vw"
          />
          <div class="flex flex-1 flex-col p-5 md:p-6">
            <span
              class="self-start rounded-full bg-sun px-3 py-1 text-[13px] font-semibold text-ink"
              >{{ c.ageLabel }}</span
            >
            <h3 class="mt-3 font-display text-xl font-bold leading-snug md:text-[22px]">
              {{ c.name }}
            </h3>
            <p class="mt-1 text-[15px] leading-[1.65] text-muted">{{ c.short }}</p>
            <span class="link-arrow mt-auto pt-4 text-[15px]">ดูรายละเอียด →</span>
          </div>
        </router-link>
      </div>
    </section>
  </div>
</template>

<script>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useHead } from '@vueuse/head'
import BentoCard from '@/components/BentoCard.vue'
import BentoIcon from '@/components/BentoIcon.vue'
import FaqList from '@/components/FaqList.vue'
import PhotoBox from '@/components/PhotoBox.vue'
import SectionHead from '@/components/SectionHead.vue'
import { contact } from '@/data/site'
import { courses, faqs, lessonSteps } from '@/data/courses'
import { courseSchema, jsonLd } from '@/data/schema'

export default {
  name: 'CourseDetailView',
  components: { BentoCard, BentoIcon, FaqList, PhotoBox, SectionHead },
  beforeRouteEnter(to, from, next) {
    next(courses.some((c) => c.slug === to.params.slug) ? undefined : '/courses')
  },
  beforeRouteUpdate(to) {
    if (!courses.some((c) => c.slug === to.params.slug)) return '/courses'
  },
  setup() {
    const route = useRoute()
    const course = computed(() => courses.find((c) => c.slug === route.params.slug))
    useHead({
      title: computed(() =>
        course.value?.seoTitle
          ? `${course.value.seoTitle} | Brighton`
          : `${course.value?.name ?? 'หลักสูตร'} - Brighton Language Academy`
      ),
      meta: [{ name: 'description', content: computed(() => course.value?.desc ?? '') }],
      script: computed(() => (course.value ? [jsonLd(courseSchema(course.value))] : []))
    })
    return { course }
  },
  data() {
    return {
      contact,
      faqs,
      steps: lessonSteps
    }
  },
  computed: {
    others() {
      return courses.filter((c) => c !== this.course).slice(0, 3)
    },
    facts() {
      const c = this.course
      return [
        ['เหมาะสำหรับ', c.ageUnit === 'ปี' ? `อายุ ${c.age} ปี` : c.tag],
        ['หลักสูตร', c.curriculum],
        ['วันเรียน', c.days],
        ['ค่าเรียน', c.price ?? 'สอบถามที่โรงเรียน']
      ]
    }
  }
}
</script>
