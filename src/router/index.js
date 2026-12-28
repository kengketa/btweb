import { createMemoryHistory, createRouter, createWebHistory, START_LOCATION } from 'vue-router'
import { programs } from '../data/programs'
import { courses } from '../data/courses'

// Every page is its own chunk, so a visitor downloads only the page they open (the build
// preloads it from the page's <head>; see scripts/build.mjs) and the others on first visit.
const HomeView = () => import('../views/HomeView.vue')
const AboutView = () => import('../views/AboutView.vue')
const CoursesView = () => import('../views/CoursesView.vue')
const ContactView = () => import('../views/ContactView.vue')
const CourseDetailView = () => import('../views/CourseDetailView.vue')
const NewsView = () => import('../views/NewsView.vue')
const PrivacyPolicyView = () => import('../views/PrivacyPolicyView.vue')
const ProgramView = () => import('../views/ProgramView.vue')
const HallOfFameView = () => import('../views/HallOfFameView.vue')
const ResultsView = () => import('../views/ResultsView.vue')
const ChristmasView = () => import('../views/ChristmasView.vue')
const ChristmasSectionView = () => import('../views/ChristmasSectionView.vue')
const NotFoundView = () => import('../views/NotFoundView.vue')

// an unknown course or album shows the not-found page, keeping the address the visitor typed
const notFound = (to) => ({
  name: 'not-found',
  params: { pathMatch: to.path.slice(1).split('/') },
  query: to.query,
  hash: to.hash
})

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/about',
    name: 'about',
    component: AboutView
  },
  {
    path: '/courses',
    name: 'courses',
    component: CoursesView
  },
  {
    path: '/courses/:slug',
    name: 'course',
    component: CourseDetailView,
    beforeEnter: (to) => courses.some((c) => c.slug === to.params.slug) || notFound(to)
  },
  // /teachers, /camp, /ef, /mep: one view, content from src/data/programs.js
  ...programs.map((p) => ({
    path: p.path,
    name: p.slug,
    component: ProgramView,
    props: { slug: p.slug }
  })),
  {
    path: '/hall-of-fame',
    name: 'hall-of-fame',
    component: HallOfFameView
  },
  {
    path: '/results',
    name: 'results',
    component: ResultsView
  },
  {
    path: '/contact',
    name: 'contact',
    component: ContactView
  },
  {
    path: '/news',
    name: 'news',
    component: NewsView
  },
  {
    path: '/privacy-policy',
    name: 'privacy-policy',
    component: PrivacyPolicyView
  },
  // the Christmas 2026 photos (issue #49). A single photo is ?photo=<id> on its album's page.
  {
    path: '/christmas-2026',
    name: 'christmas',
    component: ChristmasView
  },
  {
    path: '/christmas-2026/:slug',
    name: 'christmas-section',
    component: ChristmasSectionView,
    // the photo list is large, so it is only loaded when one of these pages opens
    beforeEnter: async (to) => {
      const { findSection } = await import('../data/christmas2026')
      return findSection(to.params.slug) ? true : notFound(to)
    }
  },
  // the short address; the build also writes it as a static redirect (scripts/build.mjs)
  { path: '/christmas', redirect: '/christmas-2026' },
  // any other address: a "page not found" page at the same URL (the build also writes
  // it to 404.html for nginx), not a redirect home, which Google reports as a soft 404
  { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView }
]

// The phone page feed changes the address as the visitor scrolls from one page into
// the next; that change must leave the scroll position alone.
let keepScrollFor = null

export function replaceKeepingScroll(router, path) {
  keepScrollFor = path
  return router.replace(path).then((failure) => {
    if (failure) keepScrollFor = null
  })
}

// room for the sticky nav above a section the page scrolls to
export const NAV_OFFSET = 96

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Scroll to a section of the current page ('' is the top), smoothly unless the visitor
// asked for less motion. Used for taps on a link to the section already in the address,
// which the router doesn't treat as a navigation.
export function scrollToSection(hash) {
  let el = hash && document.querySelector(hash)
  if (hash && !el) return
  // a target limited to some screen sizes (data-scroll-media) means the top elsewhere
  if (el && el.dataset.scrollMedia && !window.matchMedia(el.dataset.scrollMedia).matches) el = null
  const top = el ? el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET : 0
  window.scrollTo({ top, behavior: reducedMotion() ? 'auto' : 'smooth' })
}

function scrollBehavior(to, from, savedPosition) {
  if (to.path === keepScrollFor) {
    keepScrollFor = null
    return false
  }
  // opening, swiping or closing a photo over its album leaves the album where it was
  if (to.path === from.path && to.query.photo !== from.query.photo) return false
  if (savedPosition) return savedPosition
  // a section: glide there within the page, jump straight there when arriving from
  // another page, and leave room for the sticky nav either way
  // A target can limit itself to some screen sizes (data-scroll-media): elsewhere the
  // page opens at the top as usual.
  const target = to.hash ? document.querySelector(to.hash) : null
  const media = target?.dataset.scrollMedia
  if (media && !window.matchMedia(media).matches) {
    return from === START_LOCATION ? false : { top: 0 }
  }
  if (to.hash) {
    // A target marked data-scroll-glide (the booking form) glides in from the top of
    // its page even when arriving from another page; the page opens at the top first,
    // then scrolls down to it.
    if (target?.dataset.scrollGlide !== undefined && from.path !== to.path && !reducedMotion()) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      return new Promise((resolve) =>
        setTimeout(() => resolve({ el: to.hash, top: NAV_OFFSET, behavior: 'smooth' }), 150)
      )
    }
    const glide = from.path === to.path && !reducedMotion()
    return { el: to.hash, top: NAV_OFFSET, behavior: glide ? 'smooth' : 'auto' }
  }
  // back to the top of the page already open, e.g. หน้าแรก from a section of it
  if (from.path === to.path && from !== START_LOCATION)
    return { top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' }
  // first page load: already at the top, and scrolling there would force a
  // layout while the page is still rendering
  if (from === START_LOCATION) return false
  return { top: 0 }
}

// One router per app: the browser gets one, and the build makes one per pre-rendered page.
export function createAppRouter() {
  const router = createRouter({
    history: import.meta.env.SSR
      ? createMemoryHistory(import.meta.env.BASE_URL)
      : createWebHistory(import.meta.env.BASE_URL),
    routes,
    scrollBehavior
  })

  // A deploy replaces the page chunks, so a tab opened before it can't fetch the
  // next page's code. Load that page fresh instead of leaving the click dead.
  router.onError((error, to) => {
    if (/dynamically imported module|Importing a module script failed/i.test(error?.message)) {
      window.location.assign(to.fullPath)
    }
  })

  return router
}
