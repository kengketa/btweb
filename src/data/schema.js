// schema.org structured data (JSON-LD). Search engines and AI assistants read it to
// answer "where / when / what does the school teach" without parsing the page.
import { contact } from './site'
import { courses, faqs } from './courses'
import { SITE_URL } from './pages'

const SCHOOL_ID = `${SITE_URL}/#school`

export const school = {
  '@context': 'https://schema.org',
  '@type': ['EducationalOrganization', 'LocalBusiness'],
  '@id': SCHOOL_ID,
  name: 'Brighton Language Academy',
  alternateName: 'โรงเรียนสอนภาษา ไบรท์ตัน',
  description:
    'โรงเรียนสอนภาษาอังกฤษสำหรับเด็กในจังหวัดพะเยา สอนโดยครูเจ้าของภาษา หลักสูตร Oxford และ Jolly Phonics วัดระดับภาษาฟรีก่อนเริ่มเรียน',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/apple-touch-icon.png`,
  image: `${SITE_URL}/images/cover-brighton.jpg`,
  telephone: `+66${contact.tel.replace(/\D/g, '').slice(1)}`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '56/3 ถ.ประตูชัย ต.เวียง',
    addressLocality: 'อ.เมืองพะเยา',
    addressRegion: 'พะเยา',
    postalCode: '56000',
    addressCountry: 'TH'
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: contact.geo.latitude,
    longitude: contact.geo.longitude
  },
  hasMap: contact.map,
  areaServed: 'จังหวัดพะเยา',
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: contact.openingHours.days,
    opens: contact.openingHours.opens,
    closes: contact.openingHours.closes
  },
  sameAs: [contact.facebook, contact.lineAccount, contact.map],
  knowsLanguage: ['th', 'en'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'หลักสูตรภาษาอังกฤษ',
    itemListElement: courses.map((c) => ({
      '@type': 'Offer',
      itemOffered: { '@id': `${SITE_URL}/courses/${c.slug}#course` }
    }))
  }
}

export function courseSchema(c) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Course',
        '@id': `${SITE_URL}/courses/${c.slug}#course`,
        name: c.name,
        description: c.desc,
        url: `${SITE_URL}/courses/${c.slug}`,
        inLanguage: 'en',
        // ages like "3–12" (years) only; grade ranges such as "ม.1–6" have no schema.org form
        ...(c.ageUnit === 'ปี' && { typicalAgeRange: c.age.replace('–', '-') }),
        provider: { '@id': SCHOOL_ID }
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map(([q, a]) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a }
        }))
      }
    ]
  }
}

// a <script type="application/ld+json"> entry for useHead; "<" is escaped so the
// JSON can never close the script tag early
export function jsonLd(data) {
  return {
    type: 'application/ld+json',
    innerHTML: JSON.stringify(data).replace(/</g, '\\u003c')
  }
}

// Program pages (/teachers, /camp, /ef, /mep): their FAQ, plus one Event per camp week
export function programSchema(p) {
  const graph = [
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}${p.path}#faq`,
      mainEntity: p.faqs.map(([q, a]) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a }
      }))
    }
  ]
  // weeks that have already ended are left out, so search engines aren't shown past
  // events; at build time that means "ended before the build ran"
  const now = Date.now()
  for (const week of p.camp?.weeks ?? []) {
    const endDate = `${week.end}T${p.camp.closes}:00+07:00`
    if (Date.parse(endDate) <= now) continue
    graph.push({
      '@type': 'Event',
      name: `Kindy Fun Camp ${week.name}`,
      description: week.text,
      startDate: `${week.start}T${p.camp.opens}:00+07:00`,
      endDate,
      eventStatus: 'https://schema.org/EventScheduled',
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      location: { '@type': 'Place', name: school.name, address: school.address },
      organizer: { '@id': SCHOOL_ID },
      performer: { '@type': 'PerformingGroup', name: 'Brighton Language Academy Teachers' },
      image: school.image,
      url: `${SITE_URL}${p.path}`,
      offers: {
        '@type': 'Offer',
        price: p.camp.price,
        priceCurrency: 'THB',
        availability: 'https://schema.org/InStock',
        url: `${SITE_URL}/contact`,
        // the day bookings opened (camp.bookingOpens, YYYY-MM-DD), from midnight Thai time
        ...(p.camp.bookingOpens && { validFrom: `${p.camp.bookingOpens}T00:00:00+07:00` })
      }
    })
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}
