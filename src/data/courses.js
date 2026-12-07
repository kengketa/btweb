// `tone` picks the colour block used on cards: red | sun | blush | ink
// `levels` is the step-by-step outline on the course page (how the course runs, in order)
// `photo` is the course's own picture in public/images/3_courses/, named after its slug
export const courses = [
  {
    slug: 'english-level',
    days: 'เสาร์ – อาทิตย์', // วันเรียน on the course page
    logo: {
      src: '/images/3_courses/oxford-university-press.png',
      alt: 'Oxford University Press',
      width: 240,
      height: 258
    },
    flags: ['uk'], // shown small at the card's top right
    // stages: the school stages it suits (see `stages`); ageLabel: who it's for, in words
    stages: ['kinder', 'primary'],
    ageLabel: 'อายุ 3–12 ปี',
    // shown as ค่าเรียน on the course page; courses without one say สอบถามที่โรงเรียน
    price: '2,200 บาท/เดือน',
    group: 'kids',
    tag: 'อนุบาล – ประถม',
    age: '3–12',
    ageUnit: 'ปี',
    name: 'English Level',
    // the page's <title>: what parents type into Google (course name + Thai words + พะเยา)
    seoTitle: 'English Level คอร์สภาษาอังกฤษเด็ก 3–12 ปี พะเยา',
    sub: 'Oxford Curriculum',
    tone: 'red',
    photo: '/images/3_courses/english-level.jpg',
    tagline: 'พัฒนาทักษะรอบด้าน ฟัง–พูด–อ่าน–เขียน ด้วยหลักสูตร Oxford',
    desc: 'เริ่มเรียนได้ตั้งแต่ 3 ขวบ วัย 3–4 ปีเรียนผ่านบัตรคำและกิจกรรมโดยยังไม่ใช้หนังสือ ส่วนวัย 5–12 ปีเรียนด้วยหลักสูตร Oxford University Press จัดชั้นตามผลวัดระดับ ติดตามผลตลอดปี และสอบเลื่อนระดับทุกปี',
    short: 'ฟัง พูด อ่าน เขียน อย่างสมดุล ด้วยหลักสูตรแท้จาก Oxford',
    curriculum: 'Oxford University Press',
    points: [
      ['เรียนกับเจ้าของภาษา', 'สอนโดย teacher เจ้าของภาษา ลูกได้ฟังสำเนียงจริงและฝึกพูดทุกคลาส'],
      ['หลักสูตรมาตรฐานสากล', 'หลักสูตรแท้จาก Oxford University Press มาตรฐานระดับสากล'],
      ['เรียนครบ 4 ทักษะ ฟัง พูด อ่าน เขียน', 'พัฒนา ฟัง–พูด–อ่าน–เขียน อย่างเป็นระบบ'],
      ['Teacher ผู้เชี่ยวชาญ', 'ช่วยปรับพื้นฐานและต่อยอดอย่างถูกวิธี'],
      ['ใช้ได้จริง', 'เด็กเข้าใจง่าย ใช้ได้จริงในชีวิตประจำวัน'],
      ['พื้นฐานแน่น', 'เตรียมตัวสู่ระดับที่สูงขึ้นและสอบได้อย่างมั่นใจ']
    ],
    levels: {
      heading: 'ลูกจะได้เรียนอะไรในแต่ละช่วง',
      items: [
        [
          'Bunny 3Y: เริ่มจากรู้จักคำศัพท์',
          'วัยนี้ยังไม่ใช้หนังสือเรียน teacher สอนคำศัพท์ด้วยบัตรภาพ เพลง และกิจกรรม ทีละหมวด เช่น สี สัตว์ อาหารและผัก ของใช้ในบ้าน และของในห้องเรียน ปีหนึ่งเรียนครบ 12 หมวด เป้าหมายคือให้ลูกเห็นภาพแล้วบอกชื่อเป็นภาษาอังกฤษได้ เช่น เห็นรูปแมวแล้วพูดว่า “cat”'
        ],
        [
          'Puppy 4Y: เริ่มฟังเสียงในคำ',
          'เมื่อลูกรู้จักคำศัพท์แล้ว teacher จะชวนฟังว่าแต่ละคำประกอบด้วยเสียงอะไรบ้าง เช่น คำว่า cat ขึ้นต้นด้วยเสียง “เคอะ” ทักษะนี้ช่วยให้ลูกพร้อมสำหรับการอ่านในปีถัดไป'
        ],
        [
          '5 ขวบขึ้นไป: เรียนในระดับที่เหมาะกับลูก',
          'ก่อนเริ่มเรียน ลูกจะทำแบบทดสอบวัดระดับ เพื่อให้ได้เรียนในชั้นที่เหมาะกับความสามารถ ไม่ยากจนท้อ และไม่ง่ายจนเบื่อ จากนั้นเรียนด้วยหนังสือหลักสูตร Oxford University Press',
          // the Brighton levels from Joey up, shown as a row of steps under this item
          ['Joey 5Y', 'Walker', 'Jogger', 'Runner', 'Skater', 'Driver', 'Flyer', 'Explorer', 'EAP']
        ],
        [
          'ระหว่างปี: teacher ติดตามพัฒนาการ',
          'Teacher ประเมินลูกอย่างสม่ำเสมอ ทั้งการฟัง การอ่าน การเขียน คำศัพท์ และการมีส่วนร่วมในห้องเรียน ผู้ปกครองจึงเห็นว่าลูกพัฒนาขึ้นตรงไหน'
        ],
        [
          'ปลายปี: สอบเลื่อนระดับ',
          'หนังสือแต่ละระดับใช้เวลาเรียน 1 ปี ปลายปีมีสอบเพื่อดูว่าลูกพร้อมขึ้นระดับถัดไปหรือยัง ถ้าพร้อมก็เลื่อนไปเรียนระดับที่ยากขึ้น เช่น จาก Walker ขึ้นไป Jogger'
        ]
      ]
    }
  },
  {
    slug: 'brighton-phonics',
    days: 'เสาร์ – อาทิตย์', // วันเรียน on the course page
    logo: {
      src: '/images/3_courses/jolly-phonics.png',
      alt: 'Jolly Phonics',
      width: 360,
      height: 172,
      wide: true
    },
    flags: ['th'], // shown small at the card's top right
    stages: ['kinder', 'primary'],
    ageLabel: 'อายุ 5–12 ปี (อนุบาล 3 ขึ้นไป)',
    price: 'เริ่มต้น 1,000 บาท/เดือน',
    group: 'kids',
    tag: 'อนุบาล – ประถม',
    age: '5–12',
    ageUnit: 'ปี',
    name: 'Brighton Phonics',
    // the page's <title>: what parents type into Google (course name + Thai words + พะเยา)
    seoTitle: 'Brighton Phonics เรียนโฟนิกส์ 5–12 ปี พะเยา',
    sub: 'Jolly Phonics',
    tone: 'sun',
    photo: '/images/3_courses/brighton-phonics.jpg',
    tagline: 'ปูพื้นฐานการอ่านออกเสียงให้เป๊ะ ด้วยหลักสูตร Jolly Phonics',
    desc: 'หลักสูตร Jolly Phonics เริ่มที่อายุ 5 ปี แบ่งเป็น 6 ระดับ ไล่จากเสียงตัวอักษร การผสมเสียงเป็นคำ ไปจนถึงการอ่านจับใจความ เป้าหมายคือให้ลูกอ่านแล้วเข้าใจเรื่อง และรักการอ่านด้วยตัวเอง',
    short: 'อ่านออกเสียงถูกต้อง สะกดคำได้คล่อง ด้วยระบบ Jolly Phonics',
    curriculum: 'Jolly Phonics',
    points: [
      [
        'ฝึกอ่านประสมคำ แบบ Phonics',
        'ใช้หลักสูตรต้นฉบับจาก Jolly Phonics รู้เสียงตัวอักษร แล้วประสมเป็นคำได้เอง'
      ],
      ['อ่านคล่อง (Reading Fluency)', 'อ่านคำศัพท์ได้เร็วขึ้น สะกดถูกต้อง คล่องเป็นธรรมชาติ'],
      [
        'อ่านจับใจความ (Reading Comprehension)',
        'อ่านแล้วเข้าใจเรื่องที่อ่าน ตอบคำถามและเล่าต่อได้'
      ],
      ['Reading Test', 'ใช้เทคนิคที่ช่วยให้ทำข้อสอบ Reading Test ได้ดีขึ้น'],
      ['รากฐานระยะยาว', 'วางรากฐานสำคัญสำหรับการเรียนภาษาอังกฤษระดับสูงในอนาคต']
    ],
    levels: {
      heading: 'ลำดับการเรียน',
      items: [
        [
          'Level 1 · เสียงพื้นฐาน และคำ CVC',
          'รู้เสียงสระและพยัญชนะที่ใช้บ่อยใน Jolly Phonics Group 1–3 เช่น s a t i p n รู้จักสระเสียงสั้น และผสมเสียงเป็นคำแบบ CVC ได้ เช่น c-a-t → cat'
        ],
        [
          'Level 2 · ครบ 42 เสียง และคำ CCVC',
          'รู้จักเสียงในภาษาอังกฤษครบ 42 เสียงจาก 26 ตัวอักษร รู้จักการผสมเสียง (Blending) และ Digraph อ่านคำแบบ CCVC ที่ใช้สระเสียงสั้นได้ เช่น crab และมีพื้นฐาน Tricky Words กลุ่มแรก'
        ],
        [
          'Level 3 · สระเสียงยาว',
          'รู้จักสระเสียงยาว (Long Vowel Sounds) เช่น ai, ee, oa และผสมเสียงได้ทั้งสระเสียงสั้นและเสียงยาว เช่น rain, boat'
        ],
        [
          'Level 4 · คำหลายพยางค์ และประโยค',
          'รู้จักทั้งสระเสียงสั้นและเสียงยาว อ่านคำศัพท์หลายพยางค์ได้ และอ่านเป็นประโยค (Sentences) ได้'
        ],
        [
          'Level 5 · อ่านจับใจความ',
          'อ่านคำศัพท์ได้ถูกต้องตามหลัก Jolly Phonics อ่านประโยคได้ และอ่านจับใจความเรื่องสั้น (Passages) ความยาวไม่เกิน 50 คำ'
        ],
        [
          'Level 6 · อ่านเรื่องยาวขึ้น และใช้ทำข้อสอบ',
          'อ่านจับใจความเรื่องที่ยาวขึ้น ไม่เกิน 150 คำ และนำความรู้ไปใช้ในการทำข้อสอบได้'
        ]
      ]
    }
  },
  {
    slug: '4-skills-english',
    days: 'จันทร์ – ศุกร์', // วันเรียน on the course page
    logo: {
      src: '/images/3_courses/oxford-university-press.png',
      alt: 'Oxford University Press',
      width: 240,
      height: 258
    },
    flags: ['uk'], // shown small at the card's top right
    stages: ['secondary'],
    ageLabel: 'ม.1 – ม.6',
    group: 'teens',
    tag: 'มัธยม',
    age: 'ม.1–6',
    ageUnit: 'ระดับมัธยม',
    name: '4 Skills English',
    // the page's <title>: what parents type into Google (course name + Thai words + พะเยา)
    seoTitle: '4 Skills English ภาษาอังกฤษ ม.1–6 พะเยา',
    sub: 'Oxford · ระดับมัธยม',
    tone: 'blush',
    photo: '/images/3_courses/4-skills-english.jpg',
    tagline: 'ภาษาอังกฤษครบ 4 ทักษะ สำหรับนักเรียนมัธยม',
    desc: 'สำหรับนักเรียนระดับมัธยมที่ต้องการพัฒนาภาษาอังกฤษครบ 4 ทักษะอย่างเป็นระบบ พร้อมวางพื้นฐานการอ่าน–เขียนเชิงวิชาการ',
    short: 'ฟัง พูด อ่าน เขียน และ Academic Reading & Writing สำหรับวัยมัธยม',
    curriculum: 'Oxford (ระดับมัธยม)',
    points: [
      ['เรียนกับเจ้าของภาษา', 'สอนโดย teacher เจ้าของภาษา ได้ฟังสำเนียงจริงและฝึกพูดทุกคลาส'],
      [
        'หลักสูตรมาตรฐานสากล',
        'หลักสูตรจาก Oxford ที่ออกแบบสำหรับวัยมัธยม ทันสมัยและสอดคล้องกับมาตรฐานสากล'
      ],
      [
        'เรียนครบ 4 ทักษะ ฟัง พูด อ่าน เขียน',
        'พัฒนาครบ ฟัง–พูด–อ่าน–เขียน เพื่อการใช้งานจริงและเตรียมพร้อมสู่ระดับสูงขึ้น'
      ]
    ],
    levels: {
      heading: 'ฝึกแต่ละทักษะอย่างไร',
      items: [
        ['Listening', 'ฟังบทสนทนาและเรื่องราว แล้วจับใจความเพื่อเติมคำตอบ'],
        ['Reading', 'อ่านบทความที่น่าสนใจ แล้วนำมาพูดคุยและวิเคราะห์ร่วมกันในห้อง'],
        ['Speaking', 'อภิปรายแสดงความคิดเห็นเป็นภาษาอังกฤษ ทุกคนได้พูดโดยไม่ต้องกลัวผิด'],
        ['Writing', 'ตั้งแต่ไวยากรณ์ (Grammar) ที่ถูกต้อง ไปจนถึงการเขียนเรียงความ (Essay)']
      ]
    }
  },
  {
    slug: 'private-course',
    days: 'นัดวันและเวลาได้เอง', // วันเรียน on the course page
    logos: [
      { src: '/images/3_courses/ielts.png', alt: 'IELTS', width: 400, height: 118, wide: true },
      { src: '/images/3_courses/toeic.png', alt: 'TOEIC', width: 400, height: 80, wide: true }
    ],
    flags: ['th', 'uk'], // shown small at the card's top right
    stages: ['primary', 'secondary', 'adult'],
    ageLabel: 'ประถมขึ้นไป · ตัวต่อตัวหรือกลุ่มเล็ก',
    group: 'private',
    tag: 'ประถม – ผู้ใหญ่ · เตรียมสอบ',
    age: '1:1',
    ageUnit: 'ตัวต่อตัว หรือกลุ่มเล็ก',
    name: 'Private Course',
    // the page's <title>: what parents type into Google (course name + Thai words + พะเยา)
    seoTitle: 'Private Course เรียนภาษาอังกฤษตัวต่อตัว พะเยา',
    sub: 'เลือกหัวข้อได้เอง · Exam Prep',
    tone: 'ink',
    photo: '/images/3_courses/private-course.jpg',
    tagline: 'เรียนตรงจุด ตามเป้าหมายของผู้เรียน',
    desc: 'คอร์สติวภาษาอังกฤษที่ปรับตามความต้องการของผู้เรียน เลือกหัวข้อได้เองทั้งแบบตัวต่อตัวหรือกลุ่มเล็ก เหมาะสำหรับผู้ที่ต้องการพัฒนาเฉพาะด้านอย่างรวดเร็ว หรือติวเสริมสำหรับนักเรียน MEP / EP',
    short: 'ตัวต่อตัวหรือกลุ่มเล็ก เตรียมสอบ TOEIC, IELTS, TOEFL, CEFR',
    curriculum: 'ออกแบบเฉพาะผู้เรียน',
    points: [
      ['จัดตารางเรียนได้เอง', 'เลือกวันและเวลาเรียนที่สะดวก ตามตารางของผู้เรียน'],
      [
        'จับกลุ่มหรือเรียนเดี่ยวก็ได้',
        'เรียนเดี่ยวแบบเข้มข้น หรือเรียนกลุ่มกับเพื่อนที่สนใจเรื่องเดียวกัน'
      ],
      [
        'ปรับเนื้อหาตามผู้เรียน',
        'เลือกหัวข้อได้ตามต้องการ เช่น Grammar การสื่อสาร การเขียน หรือทักษะเฉพาะทาง'
      ],
      ['Exam Preparation', 'เตรียมสอบ TOEIC, IELTS, TOEFL, CEFR และสอบเข้ามหาวิทยาลัย'],
      [
        'MEP / EP Support',
        'ติวเสริมนักเรียนห้อง MEP / EP ทบทวนบทเรียน คำศัพท์รายวิชา และเตรียมสอบเข้า'
      ],
      [
        'Academic & Career',
        'เตรียมศึกษาต่อต่างประเทศ สัมภาษณ์งาน เขียน Essay และทักษะที่ใช้ในการทำงาน'
      ]
    ],
    levels: {
      heading: 'ขั้นตอนการเรียน',
      items: [
        [
          'สอบจำลอง (Mock Test)',
          'เริ่มจากสอบจำลอง เช่น IELTS หรือ TOEIC เพื่อดูว่าตอนนี้อยู่ตรงไหน'
        ],
        [
          'วางแผนเฉพาะคน',
          'ออกแบบแผนการเรียนและจำนวนชั่วโมงร่วมกัน ตามเป้าหมาย เช่น ต้องได้ IELTS 5.5 เพื่อยื่นเรียนต่อ'
        ],
        [
          'เรียนเฉพาะจุดที่ต้องมี teacher',
          'แยกส่วนที่ฝึกเองได้ ออกจากส่วนที่ต้องมี teacher ดูแล เช่น IELTS Writing ที่ต้องให้ teacher ตรวจและแนะนำ ทุกชั่วโมงเรียนจึงคุ้มค่า'
        ]
      ]
    }
  }
]

// one lesson at Brighton, the same shape in every class (course pages and the home page)
export const lessonSteps = [
  ['Warm-up', 'เพลง เกม และพูดคุยเปิดคาบ'],
  ['Learn', 'เนื้อหาใหม่ทีละช่วง ผ่านภาพและเรื่องราว'],
  ['Activity', 'ลงมือทำ เล่นเกม งานศิลปะและงานประดิษฐ์'],
  ['Wrap-up', 'ทบทวนสิ่งที่เรียน และใช้ภาษาจริงก่อนจบคาบ']
]

// Brighton's class levels, in order, for the level chart on the home page. `age` is set
// for the levels named after an age; `desc` is a one-line summary (add one when known).
export const brightonLevels = [
  { name: 'Bunny', age: '3Y', desc: 'วัย 3 ขวบ · รู้จักคำศัพท์ผ่านบัตรภาพ เพลง และกิจกรรม' },
  { name: 'Puppy', age: '4Y', desc: 'วัย 4 ขวบ · เริ่มฟังเสียงในคำ พร้อมสำหรับการอ่าน' },
  { name: 'Joey', age: '5Y', desc: 'วัย 5 ขวบ' },
  { name: 'Walker' },
  { name: 'Jogger' },
  { name: 'Runner' },
  { name: 'Skater' },
  { name: 'Driver' },
  { name: 'Flyer' },
  { name: 'Explorer' },
  { name: 'EAP', desc: 'English for Academic Purposes' }
]

// the school stages a parent picks from on the home page's course cards, in order
export const stages = [
  ['kinder', 'อนุบาล'],
  ['primary', 'ประถม'],
  ['secondary', 'มัธยม'],
  ['adult', 'ผู้ใหญ่']
]

export const courseGroups = [
  ['all', 'ทั้งหมด'],
  ['kids', 'อนุบาล – ประถม'],
  ['teens', 'มัธยม'],
  ['private', 'คอร์สส่วนตัว & เตรียมสอบ']
]

// Roboto Condensed has no Thai glyphs, so figures like "ม.1–6" stay in the heading font
export const ageFont = (age) => (/[\u0E00-\u0E7F]/.test(age) ? 'font-display' : 'font-condensed')

export const toneClass = {
  red: 'bg-brand text-white',
  sun: 'bg-sun text-ink',
  blush: 'bg-blush text-brand-deep',
  ink: 'bg-paper text-brand'
}

export const faqs = [
  [
    'ลูกไม่มีพื้นฐานเลย เรียนได้ไหม?',
    'ได้ค่ะ ก่อนเริ่มเรียนลูกจะได้ทำแบบทดสอบวัดระดับ (Placement Test) ผลสอบจะแสดงคะแนนและคลาสที่เหมาะกับลูก จากนั้นคุณพ่อคุณแม่ตัดสินใจได้เลยว่าจะเรียนคลาสนั้น หรือเลือกคลาสที่ต่ำกว่าหรือสูงกว่าก็ได้ค่ะ'
  ],
  [
    'ลูกอายุ 3 ขวบ เรียนได้หรือยัง?',
    'ได้แล้วค่ะ โรงเรียนรับนักเรียนตั้งแต่ 3 ขวบขึ้นไป วัย 3–4 ปียังไม่ใช้หนังสือ ลูกจะเรียนคำศัพท์ผ่านบัตรคำ เพลง และกิจกรรม ปีละ 12 หมวด แล้วต่อยอดสู่การประกอบเสียงตอน 4 ขวบค่ะ'
  ],
  [
    'ลูกขี้อาย ไม่กล้าพูด จะเรียนได้ไหม?',
    'ได้ค่ะ ห้องเรียนของเราเป็นแบบ Can Do Attitude ตอบผิดได้ และไม่มีการล้อเลียนจากเพื่อนๆ โดยมี Teacher และ Teacher Assistant (TA) ดูแลลูกอย่างใกล้ชิดค่ะ'
  ],
  [
    'ผู้ปกครองจะรู้พัฒนาการของลูกได้อย่างไร?',
    'Teacher และ Teacher Assistant (TA) ประเมินนักเรียนทุกเดือน และคุณพ่อคุณแม่ดูพัฒนาการของลูกได้ตลอดผ่าน LINE Official ของโรงเรียนค่ะ'
  ],
  [
    'ทดลองเรียนก่อนได้ไหม?',
    'ทดลองเรียนได้ค่ะ โดยติดต่อเจ้าหน้าที่เพื่อจองวันและเวลาทดลองเรียนก่อนค่ะ'
  ],
  [
    'Teacher เป็นชาวต่างชาติไหม?',
    'ใช่ค่ะ คลาสภาษาอังกฤษของเราสอนโดย teacher ชาวต่างชาติที่เป็นเจ้าของภาษา และจบการศึกษาด้าน Education โดยตรงค่ะ'
  ],
  [
    'มีค่ายภาษาอังกฤษช่วงปิดเทอมไหม?',
    'มีค่ะ Kindy Fun Camp เปิดทุกช่วงปิดเทอม เรียนภาษาอังกฤษผ่านการทำอาหาร ทดลองวิทยาศาสตร์ และออกสำรวจนอกห้องเรียน ดูรอบล่าสุดได้ที่หน้า ค่ายปิดเทอม'
  ],
  [
    'ค่าเรียนเท่าไร?',
    'ค่าเรียนขึ้นอยู่กับหลักสูตรและจำนวนชั่วโมง เช่น English Level 2,200 บาทต่อเดือน และ Brighton Phonics เริ่มต้น 1,000 บาทต่อเดือน สอบถามรายละเอียดและโปรโมชันล่าสุดได้ที่โรงเรียนค่ะ'
  ]
]
