/* =========================================================================
   data.js — saytdagi BARCHA tahrirlanadigan ma'lumotlar shu yerda.
   Kurs, ustoz, natija, narx yoki rasmni o'zgartirish uchun HTML'ga
   tegmasdan faqat shu fayldagi massivlarni tahrirlang.
   ========================================================================= */

/* ---------- 1. Markaz haqida umumiy ma'lumot ---------- */
// ESLATMA: telefon, email, manzil va havolalar — namuna. O'zingiznikiga almashtiring.
export const SITE = {
  name: "Interactive Education",
  phone: "+998 71 200-00-00",          // ekranda ko'rinadigan ko'rinish
  phoneRaw: "+998712000000",           // tel: havolasi uchun (bo'sh joysiz)
  phone2: "+998 90 123-45-67",
  phone2Raw: "+998901234567",
  email: "info@interactiveedu.uz",
  address: "Toshkent sh., Yunusobod tumani, Amir Temur ko'chasi, 108-uy",
  landmark: "Mo'ljal: Minor metro bekati yonida",
  workHours: "Dushanba – Shanba: 08:00 – 20:00",
  workHoursNote: "Yakshanba: 09:00 – 14:00 (faqat konsultatsiya)",
  // Google Maps: maps.google.com da manzilni toping → "Ulashish" → "Xaritani joylashtirish"
  // yoki quyidagi formatda koordinatani almashtiring.
  mapEmbed: "https://maps.google.com/maps?q=41.3385,69.2850&z=15&output=embed",
  mapLink: "https://www.google.com/maps/search/?api=1&query=41.3385,69.2850", // manzil bosilganda ochiladi
  telegramUser: "interactive_edu_admin", // t.me/<username> — admin bilan yozishma
  telegramChannel: "interactive_edu",    // t.me/<kanal> — rasmiy kanal
  socials: {
    telegram: "https://t.me/interactive_edu",
    instagram: "https://instagram.com/interactive_edu",
    youtube: "https://youtube.com/@interactive_edu",
    facebook: "https://facebook.com/interactive_edu"
  }
};

/* ---------- 2. Hero statistikasi ---------- */
export const STATS = [
  { value: 5000, suffix: "+", label: "Bitiruvchi o'quvchi", to: "results" },
  { value: 50,   suffix: "+", label: "Tajribali ustoz", to: "teachers" },
  { value: 15,   suffix: "+", label: "Turli yo'nalishdagi kurs", to: "courses" },
  { value: 95,   suffix: "%", label: "Muvaffaqiyat ko'rsatkichi", to: "results" }
];

/* ---------- 3. "Nega biz?" afzalliklari (icon — main.js dagi ICONS kaliti) ---------- */
export const ADVANTAGES = [
  { icon: "graduation", to: "teachers", title: "Tajribali ustozlar",     text: "Xalqaro sertifikatga ega, 5–15 yillik tajribali mutaxassislar dars beradi." },
  { icon: "users",      to: "pricing", title: "Kichik guruhlar",        text: "Guruhda 8–12 nafargacha o'quvchi — har biriga yetarli e'tibor qaratiladi." },
  { icon: "monitor",    to: "gallery", title: "Zamonaviy sinflar",      text: "Interaktiv doskalar, konditsioner va qulay mebel bilan jihozlangan xonalar." },
  { icon: "award",      to: "results", title: "Sertifikat",             text: "Kursni muvaffaqiyatli tugatganlarga markazning rasmiy sertifikati beriladi." },
  { icon: "calendar",   to: "courses", title: "Moslashuvchan jadval",   text: "Ertalab, tushdan keyin yoki kechqurun — o'zingizga qulay vaqtni tanlang." }
];

/* ---------- 4. Kurs kategoriyalari (filtr tugmalari) ---------- */
export const COURSE_CATEGORIES = [
  { id: "all",         label: "Hammasi" },
  { id: "tillar",      label: "Tillar" },
  { id: "it",          label: "IT" },
  { id: "aniq",        label: "Aniq fanlar" },
  { id: "abituriyent", label: "Abituriyentlar" }
];

/* ---------- 5. Kurslar ----------
   level: "Boshlang'ich" | "O'rta" | "Yuqori"
   price: oylik narx so'mda (faqat raqam)
   teacherId: TEACHERS massividagi id                                     */
export const COURSES = [
  {
    id: "ielts",
    title: "Ingliz tili (IELTS)",
    category: "tillar",
    image: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=800&q=80",
    alt: "Ingliz tili darsligi va daftar stol ustida",
    description: "IELTS imtihoniga 4 ko'nikma bo'yicha tizimli tayyorgarlik: Listening, Reading, Writing, Speaking.",
    level: "O'rta",
    duration: "6 oy",
    lessonsPerWeek: 3,
    price: 550000,
    teacherId: "t1",
    program: [
      "Diagnostik test va shaxsiy o'quv rejasi",
      "Listening: barcha savol turlari va strategiyalar",
      "Reading: skimming, scanning, True/False/Not Given",
      "Writing Task 1 va Task 2: tuzilma va baholash mezonlari",
      "Speaking: Part 1–3, ravonlik va talaffuz ustida ishlash",
      "Har oy to'liq Mock imtihon va tahlil"
    ],
    schedule: ["Du / Chor / Ju — 09:00–10:30", "Du / Chor / Ju — 15:00–16:30", "Se / Pay / Sha — 18:00–19:30"]
  },
  {
    id: "russian",
    title: "Rus tili",
    category: "tillar",
    image: "https://images.unsplash.com/photo-1513326738677-b964603b136d?auto=format&fit=crop&w=800&q=80",
    alt: "Moskva shahridagi tarixiy bino",
    description: "Noldan boshlab erkin muloqotgacha: grammatika, so'z boyligi va jonli suhbat amaliyoti.",
    level: "Boshlang'ich",
    duration: "5 oy",
    lessonsPerWeek: 3,
    price: 400000,
    teacherId: "t2",
    program: [
      "Alifbo, o'qish va to'g'ri talaffuz",
      "Kundalik muloqot uchun asosiy iboralar",
      "Kelishiklar va fe'l zamonlari",
      "Ish va o'qish uchun rasmiy uslub",
      "Rolli o'yinlar va suhbat klubi"
    ],
    schedule: ["Du / Chor / Ju — 11:00–12:30", "Se / Pay / Sha — 16:00–17:30"]
  },
  {
    id: "korean",
    title: "Koreys tili",
    category: "tillar",
    image: "https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=800&q=80",
    alt: "Seul shahrining kechki manzarasi",
    description: "Hangul yozuvidan TOPIK imtihonigacha. Koreyada o'qish va ishlash uchun ishonchli poydevor.",
    level: "Boshlang'ich",
    duration: "8 oy",
    lessonsPerWeek: 3,
    price: 450000,
    teacherId: "t3",
    program: [
      "Hangul alifbosi va o'qish qoidalari",
      "Asosiy grammatika va hurmat shakllari",
      "Kundalik va ish muloqoti",
      "TOPIK I va TOPIK II formatidagi testlar",
      "Koreys madaniyati va odob-axloq qoidalari"
    ],
    schedule: ["Du / Chor / Ju — 14:00–15:30", "Se / Pay / Sha — 10:00–11:30"]
  },
  {
    id: "frontend",
    title: "Frontend dasturlash",
    category: "it",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
    alt: "Noutbuk ekranida dastur kodi",
    description: "HTML, CSS, JavaScript va React. Real loyihalar bilan portfolio yarating va ishga tayyorlaning.",
    level: "O'rta",
    duration: "7 oy",
    lessonsPerWeek: 3,
    price: 700000,
    teacherId: "t4",
    program: [
      "HTML5 va semantik belgilash",
      "CSS3, Flexbox, Grid va adaptiv dizayn",
      "JavaScript (ES6+), DOM va asinxron dasturlash",
      "Git, GitHub va jamoada ishlash",
      "React: komponentlar, hooklar, routing",
      "Bitiruv loyihasi va rezyume tayyorlash"
    ],
    schedule: ["Du / Chor / Ju — 16:00–18:00", "Se / Pay / Sha — 18:30–20:30"]
  },
  {
    id: "python",
    title: "Python dasturlash",
    category: "it",
    image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=800&q=80",
    alt: "Ekranda Python dasturlash tilidagi kod",
    description: "Dasturlashga eng oson kirish yo'li: Python asoslari, Telegram botlar va backend (Django).",
    level: "Boshlang'ich",
    duration: "6 oy",
    lessonsPerWeek: 3,
    price: 650000,
    teacherId: "t5",
    program: [
      "Python sintaksisi, o'zgaruvchilar va ma'lumot turlari",
      "Shartlar, sikllar va funksiyalar",
      "OOP — obyektga yo'naltirilgan dasturlash",
      "Fayllar, API va kutubxonalar bilan ishlash",
      "Telegram bot yaratish (aiogram)",
      "Django asoslari va bitiruv loyihasi"
    ],
    schedule: ["Du / Chor / Ju — 10:00–12:00", "Se / Pay / Sha — 15:00–17:00"]
  },
  {
    id: "math",
    title: "Matematika",
    category: "aniq",
    image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=800&q=80",
    alt: "Doskada yozilgan matematik formulalar",
    description: "Maktab dasturini mustahkamlash va olimpiadaga tayyorgarlik. Mantiqiy fikrlashni rivojlantiring.",
    level: "O'rta",
    duration: "9 oy",
    lessonsPerWeek: 3,
    price: 420000,
    teacherId: "t6",
    program: [
      "Algebra: tenglamalar, tengsizliklar, funksiyalar",
      "Geometriya: planimetriya va stereometriya",
      "Trigonometriya va logarifmlar",
      "Hosila va integral asoslari",
      "Olimpiada masalalari va nostandart yechimlar"
    ],
    schedule: ["Du / Chor / Ju — 08:30–10:00", "Se / Pay / Sha — 14:00–15:30"]
  },
  {
    id: "physics",
    title: "Fizika",
    category: "aniq",
    image: "https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?auto=format&fit=crop&w=800&q=80",
    alt: "Fizika tajribasi uchun laboratoriya jihozlari",
    description: "Mexanikadan kvant fizikasigacha: nazariya, masala yechish va qiziqarli tajribalar.",
    level: "O'rta",
    duration: "9 oy",
    lessonsPerWeek: 2,
    price: 420000,
    teacherId: "t7",
    program: [
      "Mexanika: kinematika va dinamika",
      "Molekulyar fizika va termodinamika",
      "Elektr va magnetizm",
      "Optika va to'lqinlar",
      "Atom va yadro fizikasi, test masalalari"
    ],
    schedule: ["Se / Pay — 09:00–11:00", "Se / Pay — 16:00–18:00"]
  },
  {
    id: "chemistry",
    title: "Kimyo",
    category: "aniq",
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80",
    alt: "Laboratoriyada kimyoviy probirkalar",
    description: "Umumiy, anorganik va organik kimyo. Laboratoriya mashg'ulotlari bilan chuqur o'rganish.",
    level: "Yuqori",
    duration: "9 oy",
    lessonsPerWeek: 2,
    price: 420000,
    teacherId: "t8",
    program: [
      "Atom tuzilishi va davriy jadval",
      "Kimyoviy bog'lanish va reaksiyalar",
      "Eritmalar va elektroliz",
      "Organik kimyo: uglevodorodlar va ularning hosilalari",
      "Hisoblash masalalari va test strategiyasi"
    ],
    schedule: ["Du / Ju — 11:00–13:00", "Se / Sha — 17:00–19:00"]
  },
  {
    id: "abituriyent",
    title: "Abituriyentlar uchun tayyorlov",
    category: "abituriyent",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80",
    alt: "Imtihonga tayyorlanayotgan o'quvchi",
    description: "Oliy o'quv yurtlariga kirish testlariga kompleks tayyorgarlik: blok fanlar va haftalik DTM testlari.",
    level: "Yuqori",
    duration: "10 oy",
    lessonsPerWeek: 5,
    price: 800000,
    teacherId: "t6",
    program: [
      "Boshlang'ich diagnostika va yo'nalish tanlash",
      "Ikki asosiy blok fan bo'yicha chuqur tayyorgarlik",
      "Majburiy fanlar: ona tili, matematika, tarix",
      "Har hafta DTM formatida sinov testi",
      "Psixologik tayyorgarlik va vaqtni boshqarish",
      "Hujjat topshirish bo'yicha maslahatlar"
    ],
    schedule: ["Du – Ju — 08:00–11:00", "Du – Ju — 14:00–17:00"]
  }
];

/* ---------- 6. Narxlar (tariflar) ----------
   monthly: oylik narx (so'm); durationMonths: to'liq kurs davomiyligi
   PRICING_DISCOUNT: to'liq kurs uchun bir martalik to'lovdagi chegirma (%) */
export const PRICING_DISCOUNT = 15;

export const PRICING_PLANS = [
  {
    id: "standard",
    name: "Standart",
    description: "Guruhda o'qishni boshlash uchun ideal tanlov",
    monthly: 450000,
    durationMonths: 6,
    lessonsPerWeek: 3,
    lessonLength: "90 daqiqa",
    popular: false,
    features: [
      { text: "12 kishigacha guruh",            included: true },
      { text: "O'quv materiallari",             included: true },
      { text: "Oylik test va hisobot",          included: true },
      { text: "Markaz sertifikati",             included: true },
      { text: "Qo'shimcha konsultatsiyalar",    included: false },
      { text: "Mock imtihonlar",                included: false },
      { text: "Shaxsiy mentor",                 included: false }
    ]
  },
  {
    id: "premium",
    name: "Premium",
    description: "Tez va kafolatli natija istaganlar uchun",
    monthly: 650000,
    durationMonths: 6,
    lessonsPerWeek: 4,
    lessonLength: "90 daqiqa",
    popular: true,
    features: [
      { text: "8 kishigacha kichik guruh",      included: true },
      { text: "O'quv materiallari",             included: true },
      { text: "Haftalik test va hisobot",       included: true },
      { text: "Markaz sertifikati",             included: true },
      { text: "Qo'shimcha konsultatsiyalar",    included: true },
      { text: "Har oy Mock imtihon",            included: true },
      { text: "Shaxsiy mentor",                 included: false }
    ]
  },
  {
    id: "individual",
    name: "Individual",
    description: "Ustoz bilan yakkama-yakka, sizning tempingizda",
    monthly: 1200000,
    durationMonths: 4,
    lessonsPerWeek: 3,
    lessonLength: "60 daqiqa",
    popular: false,
    features: [
      { text: "Yakkama-yakka dars",             included: true },
      { text: "Shaxsiy o'quv rejasi",           included: true },
      { text: "Har darsdan keyin hisobot",      included: true },
      { text: "Markaz sertifikati",             included: true },
      { text: "Qo'shimcha konsultatsiyalar",    included: true },
      { text: "Mock imtihonlar",                included: true },
      { text: "Shaxsiy mentor 24/7",            included: true }
    ]
  }
];

/* ---------- 7. Ustozlar ---------- */
export const TEACHERS = [
  {
    id: "t1",
    name: "Dilnoza Karimova",
    subject: "Ingliz tili (IELTS)",
    experience: 9,
    certificates: ["IELTS 8.5", "CELTA"],
    bio: "300 dan ortiq o'quvchini IELTS 7+ natijaga olib chiqqan. Writing bo'yicha mutaxassis.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80",
    socials: { telegram: "https://t.me/", instagram: "https://instagram.com/", linkedin: "https://linkedin.com/" }
  },
  {
    id: "t2",
    name: "Elena Smirnova",
    subject: "Rus tili",
    experience: 14,
    certificates: ["TRKI-3", "Filologiya magistri"],
    bio: "Rus tilini o'zbek tilida so'zlashuvchilarga o'rgatish bo'yicha muallif metodika yaratgan.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=600&q=80",
    socials: { telegram: "https://t.me/", instagram: "https://instagram.com/" }
  },
  {
    id: "t3",
    name: "Kim Ji-won",
    subject: "Koreys tili",
    experience: 7,
    certificates: ["TOPIK 6", "Seul Milliy universiteti"],
    bio: "Ona tili koreys tili bo'lgan ustoz. Darslarini jonli muloqot va madaniyat orqali o'tadi.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
    socials: { telegram: "https://t.me/", instagram: "https://instagram.com/", linkedin: "https://linkedin.com/" }
  },
  {
    id: "t4",
    name: "Jasur Toshmatov",
    subject: "Frontend dasturlash",
    experience: 8,
    certificates: ["Meta Frontend Developer", "Senior Developer"],
    bio: "Xalqaro IT kompaniyada Senior Frontend dasturchi. 40+ shogirdi IT kompaniyalarda ishlaydi.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    socials: { telegram: "https://t.me/", linkedin: "https://linkedin.com/" }
  },
  {
    id: "t5",
    name: "Bekzod Rahimov",
    subject: "Python dasturlash",
    experience: 6,
    certificates: ["PCAP", "Backend Developer"],
    bio: "Backend va Telegram bot dasturlash bo'yicha amaliyotchi. Murakkab narsani sodda tushuntiradi.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
    socials: { telegram: "https://t.me/", instagram: "https://instagram.com/", linkedin: "https://linkedin.com/" }
  },
  {
    id: "t6",
    name: "Akmal Yusupov",
    subject: "Matematika",
    experience: 15,
    certificates: ["Oliy toifali o'qituvchi", "Olimpiada murabbiyi"],
    bio: "Respublika olimpiadasi g'oliblarini tayyorlagan. Abituriyentlar dasturining rahbari.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80",
    socials: { telegram: "https://t.me/", instagram: "https://instagram.com/" }
  },
  {
    id: "t7",
    name: "Sardor Aliyev",
    subject: "Fizika",
    experience: 10,
    certificates: ["Fizika-matematika fanlari nomzodi"],
    bio: "Har bir mavzuni tajriba bilan ko'rsatib beradi. DTM fizika blokida o'rtacha natija — 85%.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80",
    socials: { telegram: "https://t.me/", linkedin: "https://linkedin.com/" }
  },
  {
    id: "t8",
    name: "Malika Nazarova",
    subject: "Kimyo",
    experience: 11,
    certificates: ["Oliy toifali o'qituvchi", "Kimyo magistri"],
    bio: "Kimyoni laboratoriya amaliyoti orqali qiziqarli fanga aylantiradi. Ko'plab grant sohiblari ustozi.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
    socials: { telegram: "https://t.me/", instagram: "https://instagram.com/" }
  }
];

/* ---------- 8. O'quvchilar natijalari ---------- */
export const RESULTS = [
  { name: "Aziza Rahmonova",  result: "IELTS 7.5",       detail: "Ingliz tili (IELTS) · 5 oyda", courseId: "ielts",   image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80" },
  { name: "Javohir Usmonov",  result: "Grant — TATU",    detail: "Abituriyentlar · 2026", courseId: "abituriyent",          image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80" },
  { name: "Madina Qodirova",  result: "DTM 189 ball",    detail: "Abituriyentlar · 2026", courseId: "abituriyent",          image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=400&q=80" },
  { name: "Sherzod Karimov",  result: "Junior Developer", detail: "Frontend · EPAM'da ishlaydi", courseId: "frontend",   image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80" },
  { name: "Nilufar Saidova",  result: "TOPIK 5",         detail: "Koreys tili · Koreyada o'qiydi", courseId: "korean", image: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=400&q=80" },
  { name: "Doniyor Ergashev", result: "IELTS 8.0",       detail: "Ingliz tili (IELTS) · 7 oyda", courseId: "ielts",   image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=400&q=80" },
  { name: "Sevara Alimova",   result: "Grant — TDTU",    detail: "Abituriyentlar · 2025", courseId: "abituriyent",          image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80" },
  { name: "Otabek Nurmatov",  result: "Olimpiada g'olibi", detail: "Matematika · viloyat bosqichi", courseId: "math", image: "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?auto=format&fit=crop&w=400&q=80" }
];

/* ---------- 9. Fikrlar (testimonials) ---------- */
export const TESTIMONIALS = [
  {
    name: "Aziza Rahmonova",
    course: "Ingliz tili (IELTS)",
    courseId: "ielts",
    rating: 5,
    text: "Dastlab IELTS 5.0 edim, 5 oyda 7.5 oldim! Dilnoza opaning Writing bo'yicha darslari juda foydali bo'ldi. Har oyda o'tkazilgan Mock imtihonlar haqiqiy imtihon stressini yengishga yordam berdi.",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80"
  },
  {
    name: "Javohir Usmonov",
    course: "Abituriyentlar uchun tayyorlov",
    courseId: "abituriyent",
    rating: 5,
    text: "Haftalik DTM testlari tufayli imtihonda umuman hayajonlanmadim. Ustozlar har bir xatoni tahlil qilib berishdi. Natijada TATU'ga grant asosida o'qishga kirdim. Rahmat, Interactive Education!",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80"
  },
  {
    name: "Sherzod Karimov",
    course: "Frontend dasturlash",
    courseId: "frontend",
    rating: 5,
    text: "Kurs davomida 6 ta real loyiha qildim va portfolio yig'dim. Jasur aka nafaqat kod yozishni, balki jamoada ishlashni ham o'rgatdi. Kursni tugatib, 2 oy ichida ishga joylashdim.",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80"
  },
  {
    name: "Nilufar Saidova",
    course: "Koreys tili",
    courseId: "korean",
    rating: 5,
    text: "Hangulni bilmay kelgan edim, 8 oyda TOPIK 5 oldim. Darslar juda qiziqarli — koreys madaniyati, filmlar, qo'shiqlar orqali o'rgandik. Hozir Seulda o'qiyapman!",
    image: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=200&q=80"
  },
  {
    name: "Gulnora Tursunova",
    course: "Matematika (ota-ona fikri)",
    courseId: "math",
    rating: 4,
    text: "O'g'lim matematikadan qiynalardi, endi bu uning sevimli faniga aylandi. Har oy natijalar haqida hisobot yuborishadi — bu ota-ona sifatida menga juda yoqadi.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80"
  }
];

/* ---------- 10. Galereya ----------
   type: "image" | "video"
   video uchun: youtubeId (YouTube havolasidagi ?v= dan keyingi qism)
                yoki videoSrc: "assets/videos/fayl.mp4"
   size: "" | "tall" | "wide" — masonry ko'rinish uchun (ixtiyoriy)          */
export const GALLERY_CATEGORIES = [
  { id: "all",           label: "Hammasi" },
  { id: "darslar",       label: "Darslar" },
  { id: "tadbirlar",     label: "Tadbirlar" },
  { id: "bitiruvchilar", label: "Bitiruvchilar" }
];

export const GALLERY = [
  { type: "image", category: "darslar",       size: "tall", title: "Ingliz tili darsi",
    thumb: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=600&q=75",
    full:  "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1600&q=85",
    alt: "O'quvchilar sinfda ustozni tinglamoqda" },
  { type: "video", category: "tadbirlar",     size: "wide", title: "Markazimiz bilan tanishuv (video)",
    youtubeId: "jNQXAC9IVRw", // ← o'zingizning YouTube video ID ingizni yozing
    thumb: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=75",
    alt: "Konferensiya zalidagi tadbir" },
  { type: "image", category: "darslar",       size: "", title: "Guruh bilan loyiha ustida ishlash",
    thumb: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=75",
    full:  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=85",
    alt: "O'quvchilar noutbuklar atrofida birga ishlamoqda" },
  { type: "image", category: "darslar",       size: "", title: "Kutubxona va mutolaa zali",
    thumb: "https://images.unsplash.com/photo-1564981797816-1043664bf78d?auto=format&fit=crop&w=600&q=75",
    full:  "https://images.unsplash.com/photo-1564981797816-1043664bf78d?auto=format&fit=crop&w=1600&q=85",
    alt: "Katta derazali yorug' kutubxona va o'qish stollari" },
  { type: "image", category: "tadbirlar",     size: "tall", title: "Ochiq eshiklar kuni",
    thumb: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=600&q=75",
    full:  "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1600&q=85",
    alt: "Sahnada taqdimot qilayotgan ma'ruzachi" },
  { type: "image", category: "darslar",       size: "", title: "Dasturlash darsi",
    thumb: "https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=600&q=75",
    full:  "https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1600&q=85",
    alt: "Kompyuter oldida o'qiyotgan o'quvchi" },
  { type: "video", category: "bitiruvchilar", size: "", title: "Bitiruvchilar fikri (video)",
    youtubeId: "jNQXAC9IVRw", // ← o'zingizning YouTube video ID ingizni yozing
    thumb: "https://images.unsplash.com/photo-1627556704302-624286467c65?auto=format&fit=crop&w=600&q=75",
    alt: "Diplom ushlab turgan bitiruvchi" },
  { type: "image", category: "tadbirlar",     size: "wide", title: "Intellektual o'yin — Zakovat",
    thumb: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=900&q=75",
    full:  "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1600&q=85",
    alt: "Tadbir zalida yig'ilgan ishtirokchilar" },
  { type: "image", category: "darslar",       size: "", title: "Kutubxona va mustaqil ta'lim zonasi",
    thumb: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?auto=format&fit=crop&w=600&q=75",
    full:  "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?auto=format&fit=crop&w=1600&q=85",
    alt: "Javonlarda terilgan kitoblar" },
  { type: "image", category: "bitiruvchilar", size: "", title: "Sertifikat topshirish marosimi",
    thumb: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=600&q=75",
    full:  "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1600&q=85",
    alt: "Universitet binosi oldidagi talabalar" }
];

/* ---------- 13. Bosh ekran slaydlari (avtomatik almashadi) ---------- */
export const HERO_SLIDES = [
  {
    title: "Kelajak uchun interaktiv ta'lim",
    text: "Tillar, IT va aniq fanlar bo'yicha natijaga yo'naltirilgan kurslar",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1920&q=80",
    alt: "Sinfxonada ustoz o'quvchilarga dars o'tmoqda"
  },
  {
    title: "Bugungi bilim — ertangi yutuq",
    text: "Kichik guruhlar va har bir o'quvchiga individual yondashuv",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1920&q=80",
    alt: "O'quvchilar noutbuk atrofida birga shug'ullanmoqda"
  },
  {
    title: "Zamonaviy usullar, aniq natija",
    text: "Interaktiv darslar, mock imtihonlar va doimiy monitoring",
    image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1920&q=80",
    alt: "Talabalar katta auditoriyada imtihon yozmoqda"
  }
];

/* ---------- 14. Bosh ekrandagi tezkor havolalar ---------- */
export const QUICK_LINKS = [
  { icon: "graduation", label: "Kurslar",           href: "#/courses" },
  { icon: "users",      label: "Ustozlar",          href: "#/teachers" },
  { icon: "edit",       label: "Ro'yxatdan o'tish", href: "#/register" },
  { icon: "school",     label: "Markaz haqida",     href: "#/about" }
];

/* ---------- 15. Yangiliklar ----------
   date: YYYY-MM-DD,  readTime: daqiqa,  likes: yoqtirishlar soni
   body: yangilik sahifasidagi to'liq matn (har element — alohida xatboshi) */
export const NEWS = [
  {
    id: "n1",
    date: "2026-12-05",
    title: "IELTS 8.0: o'quvchimiz yangi rekord o'rnatdi",
    excerpt: "Kurs bitiruvchisi Madina Rahimova IELTS imtihonidan 8.0 ball olib, markazimiz rekordini yangiladi.",
    body: [
      "Ingliz tili (IELTS) kursi bitiruvchisi Madina Rahimova imtihondan umumiy 8.0 ball oldi. Speaking bo'limidan esa 8.5 ball to'pladi.",
      "Madina kursda 6 oy shug'ullangan, har hafta mock imtihonlarda qatnashgan. Hozir u xorijiy universitetlarga hujjat topshirishga tayyorlanmoqda."
    ],
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80",
    alt: "O'quvchi daftarga yozmoqda",
    readTime: 2,
    likes: 184
  },
  {
    id: "n2",
    date: "2026-12-01",
    title: "Qishki intensiv kurslarga qabul boshlandi",
    excerpt: "Yanvar oyida 4 haftalik intensiv guruhlar: IELTS, matematika va Python. Joylar soni cheklangan.",
    body: [
      "Qishki ta'til davrida 4 haftalik intensiv guruhlar ochiladi: IELTS, matematika va Python dasturlash.",
      "Darslar har kuni 3 soatdan o'tadi. 20-dekabrgacha ro'yxatdan o'tganlarga 10% chegirma beriladi."
    ],
    image: "https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=800&q=80",
    alt: "Stol ustida daftar va kitoblar",
    readTime: 2,
    likes: 142
  },
  {
    id: "n3",
    date: "2026-11-24",
    title: "Frontend o'quvchilarimiz hakatonda 1-o'rinni egalladi",
    excerpt: "\"Code Uzbekistan\" yoshlar hakatonida jamoamiz ta'lim platformasi loyihasi bilan g'olib bo'ldi.",
    body: [
      "Frontend dasturlash kursining 4 nafar o'quvchisi yoshlar hakatonida 48 soat ichida onlayn ta'lim platformasini yaratdi.",
      "Hakamlar loyihaning dizayni va foydalanish qulayligini yuqori baholadi. G'oliblar markazimizdan bepul keyingi bosqich kursini sovg'a sifatida oldi."
    ],
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
    alt: "Jamoa noutbuklar atrofida ishlamoqda",
    readTime: 3,
    likes: 211
  },
  {
    id: "n4",
    date: "2026-11-15",
    title: "Ochiq eshiklar kuni: 30-noyabr",
    excerpt: "Sinflarimiz bilan tanishing, ustozlar bilan suhbatlashing va bepul daraja testini topshiring.",
    body: [
      "30-noyabr kuni soat 10:00 dan 16:00 gacha markazimizda ochiq eshiklar kuni bo'lib o'tadi.",
      "Mehmonlar sinflarni ko'rishi, ustozlar bilan suhbatlashishi va ingliz tili hamda matematikadan bepul daraja testini topshirishi mumkin."
    ],
    image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80",
    alt: "Ustoz sinfda o'quvchilar bilan",
    readTime: 1,
    likes: 97
  },
  {
    id: "n5",
    date: "2026-11-08",
    title: "Abituriyentlar uchun bepul mock-test",
    excerpt: "Har shanba DTM formatidagi sinov testi: natijalar va tahlil 24 soat ichida Telegram orqali yuboriladi.",
    body: [
      "Abituriyentlar uchun har shanba soat 09:00 da DTM formatidagi bepul sinov testi o'tkaziladi.",
      "Natijalar va xatolar tahlili 24 soat ichida Telegram orqali yuboriladi. Qatnashish uchun oldindan ro'yxatdan o'ting."
    ],
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80",
    alt: "O'quvchilar sinfda test yechmoqda",
    readTime: 2,
    likes: 156
  },
  {
    id: "n6",
    date: "2026-10-28",
    title: "Yangi filial: Chilonzorda ochildi",
    excerpt: "Chilonzor tumanidagi yangi filialimizda 6 ta zamonaviy sinf va kompyuter xonasi bor.",
    body: [
      "Chilonzor tumanida markazimizning ikkinchi filiali ochildi. Unda 6 ta zamonaviy sinf, kompyuter xonasi va kutubxona bor.",
      "Filialda ingliz tili, matematika va IT kurslari bo'yicha guruhlar shakllantirilmoqda."
    ],
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
    alt: "Yorug' va zamonaviy sinfxona",
    readTime: 1,
    likes: 123
  }
];

/* ---------- 16. Ko'p so'raladigan savollar (FAQ) ---------- */
export const FAQ = [
  {
    q: "Interactive Education qanday markaz?",
    a: "Biz tillar, IT va aniq fanlar bo'yicha kurslar o'tadigan o'quv markazimiz. Darslar kichik guruhlarda, tajribali ustozlar tomonidan, aniq natijaga yo'naltirilgan dastur asosida o'tiladi."
  },
  {
    q: "Markaz qayerda joylashgan?",
    a: "Toshkent shahri, Yunusobod tumani, Amir Temur ko'chasi, 108-uy. Mo'ljal: Minor metro bekati yonida."
  },
  {
    q: "Guruhlarda nechta o'quvchi bo'ladi?",
    a: "Har bir guruhda 8–12 nafargacha o'quvchi bo'ladi. Bu ustozga har bir o'quvchiga yetarli e'tibor berish imkonini beradi. Individual darslar ham mavjud."
  },
  {
    q: "Kursga qanday yozilish mumkin?",
    a: "Saytdagi ro'yxatdan o'tish formasini to'ldiring yoki bizga qo'ng'iroq qiling. Administratorimiz siz bilan bog'lanib, daraja testi va bepul sinov darsi vaqtini belgilaydi."
  },
  {
    q: "To'lovni qanday amalga oshirish mumkin?",
    a: "Naqd pul, plastik karta, Click yoki Payme orqali. Butun kurs uchun bir martada to'lasangiz, oylik narxdan chegirma beriladi."
  }
];

/* ---------- 17. "Markaz haqida" sahifasi ---------- */
export const ABOUT = {
  title: "Interaktiv ta'lim — aniq natija",
  paragraphs: [
    "Interactive Education tillar, IT va aniq fanlar bo'yicha kurslar o'tadigan zamonaviy o'quv markazi. Darslar kichik guruhlarda, amaliy mashg'ulotlar asosida olib boriladi.",
    "Har bir o'quvchi darajasini aniqlash testidan o'tadi va shaxsiy o'quv rejasini oladi. Ota-onalar farzandining natijalaridan muntazam xabardor bo'lib boradi."
  ],
  image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80",
  alt: "O'quvchilar noutbuk atrofida birga shug'ullanmoqda",
  values: [
    { icon: "award",      to: "courses", title: "Missiyamiz",         text: "Har bir o'quvchiga sifatli bilim va mustaqil fikrlash ko'nikmasini berish." },
    { icon: "eye",        to: "results", title: "Kelajak qarashimiz", text: "Zamonaviy kasblar va nufuzli universitetlarga yo'l ochadigan markaz bo'lish." },
    { icon: "users",      to: "teachers", title: "Qadriyatlarimiz",    text: "Hurmat, mas'uliyat, halollik va har bir o'quvchiga individual yondashuv." }
  ]
};

/* ---------- 18. Maxfiylik siyosati va foydalanish shartlari ----------
   ESLATMA: bu — namuna matn. Saytni ishga tushirishdan oldin yurist bilan tekshirib oling. */
export const LEGAL = {
  privacy: [
    { title: "Qanday ma'lumotlarni yig'amiz", text: ["Faqat siz formada o'zingiz yozgan ma'lumotlar: ism familiya, telefon raqam, email, yosh, tanlangan kurs, qulay vaqt va xabar matni."] },
    { title: "Ma'lumotlardan qanday foydalanamiz", text: ["Siz bilan bog'lanish, savolingizga javob berish, darajangizni aniqlash va mos guruhni tanlash uchun.", "Ma'lumotlaringizni reklama maqsadida sotmaymiz."] },
    { title: "Ma'lumotlar qayerga yuboriladi", text: ["Formadagi ma'lumotlar Telegram xizmati orqali markaz administratoriga yetkaziladi. Saytning o'zida ular saqlanmaydi."] },
    { title: "Brauzeringizda saqlanadigan ma'lumotlar", text: ["Tanlangan til, yoqtirgan yangiliklaringiz va oxirgi ariza vaqti faqat sizning brauzeringizda saqlanadi. Ularni brauzer sozlamalaridan o'chirishingiz mumkin."] },
    { title: "Tashqi xizmatlar", text: ["Sahifalarda Google xaritasi, YouTube videolari va Unsplash rasmlari ishlatiladi. Bu xizmatlar o'z maxfiylik qoidalariga amal qiladi."] },
    { title: "Sizning huquqlaringiz", text: ["Ma'lumotlaringizni ko'rish, tuzatish yoki o'chirishni istalgan vaqtda so'rashingiz mumkin."] }
  ],
  terms: [
    { title: "Umumiy qoidalar", text: ["Saytdan foydalanish orqali siz ushbu shartlarga rozilik bildirasiz."] },
    { title: "Ariza va ro'yxatdan o'tish", text: ["Saytdagi ariza — dastlabki so'rov. Guruhdagi joy administrator siz bilan bog'lanib tasdiqlagandan keyin band qilinadi.", "Formada to'g'ri va o'zingizga tegishli ma'lumotlarni kiriting."] },
    { title: "Narxlar va to'lov", text: ["Saytdagi narxlar ma'lumot uchun berilgan va o'zgarishi mumkin. Yakuniy narx va to'lov tartibi o'quv shartnomasida ko'rsatiladi."] },
    { title: "Dars jadvali", text: ["Jadval guruhlar to'lishiga qarab o'zgarishi mumkin. O'zgarishlar haqida o'quvchilarga oldindan xabar beriladi."] },
    { title: "Sayt materiallari", text: ["Saytdagi matn va dizayndan markazning roziligisiz foydalanish mumkin emas."] }
  ]
};
