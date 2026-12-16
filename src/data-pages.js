/* =========================================================================
   data-pages.js — menyudagi ichki sahifalar: Maktab tarixi, Qoidalar,
   Stipendiya, To'garaklar, Tadbir kalendari va boshqalar.

   ESLATMA: matnlar — namuna. O'zingizniki bilan almashtiring.
   Har bir sahifa bo'limlardan iborat, bo'lim turi "type" da yoziladi:
     split — matn + rasm        cards — ikonkali kartalar     photos — rasmli kartalar
     steps — bosqichlar         accordion — ochiladigan ro'yxat
     timeline — tarix chizig'i  letter — murojaat matni       people — xodimlar
     cta — chaqiriq tugmasi (comment — arizaning "Izoh" maydoniga tushadigan matn)
   Bo'limni nusxalab, o'chirib yoki joyini almashtirib ishlatsangiz bo'ladi.
   ========================================================================= */
const img = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1000&q=80`;

/* ---------- Ta'lim bosqichlari ---------- */
export const STAGES = [
  { to: "explorers", name: "Explorers", age: "5–6 yosh",   image: img("1511949860663-92c5c57d48a7"), alt: "Bola rangli qalamlar bilan rasm chizmoqda", text: "Maktabga tayyorgarlik: o'yin, nutq, sanoq va birinchi inglizcha so'zlar." },
  { to: "juniors",   name: "Juniors",   age: "1–4-sinf",  image: img("1588072432836-e10032774350"), alt: "O'quvchi sinfda daftarga yozmoqda", text: "Ravon o'qish, to'g'ri yozish, hisoblash va mustaqil ishlash odati." },
  { to: "middles",   name: "Middles",   age: "5–8-sinf",  image: img("1509062522246-3755977927d7"), alt: "O'quvchilar sinfda ustozni tinglamoqda", text: "Til, aniq fan va dasturlash — qiziqishni topib, ko'nikmaga aylantirish." },
  { to: "seniors",   name: "Seniors",   age: "9–11-sinf", image: img("1503676382389-4809596d5290"), alt: "Qo'lida kitoblar ushlab turgan o'quvchi", text: "Universitetga kirish, til sertifikati yoki birinchi kasb sari aniq reja." }
];

/* ---------- Tadbirlar (Tadbir kalendari) ----------
   Bir martalik:  date: "2026-12-20"
   Har hafta:     weekly: 6 (1 — dushanba ... 7 — yakshanba), from: "2026-11-14" (shu kundan boshlab)
   Har yili:      yearly: "03-21" (oy-kun)
   type: event — tadbir, exam — test, deadline — muddat, holiday — bayram.  to, time — ixtiyoriy */
export const EVENT_TYPES = [
  { id: "event",    label: "Tadbirlar" },
  { id: "exam",     label: "Test va imtihonlar" },
  { id: "deadline", label: "Muhim muddatlar" },
  { id: "holiday",  label: "Bayramlar" }
];
export const EVENTS = [
  { type: "exam",     weekly: 6, from: "2026-11-14", time: "09:00", title: "Bepul mock-test", to: "news/n5" },
  { type: "event",    date: "2026-11-30", time: "10:00–16:00", title: "Ochiq eshiklar kuni", to: "news/n4" },
  { type: "deadline", date: "2026-12-20", title: "Qishki intensivga chegirma: oxirgi kun", to: "news/n2" },
  { type: "holiday",  yearly: "01-01", title: "Yangi yil" },
  { type: "holiday",  yearly: "03-08", title: "Xalqaro xotin-qizlar kuni" },
  { type: "holiday",  yearly: "03-21", title: "Navro'z bayrami" },
  { type: "holiday",  yearly: "05-09", title: "Xotira va qadrlash kuni" },
  { type: "holiday",  yearly: "09-01", title: "Mustaqillik kuni" },
  { type: "holiday",  yearly: "10-01", title: "O'qituvchi va murabbiylar kuni" },
  { type: "holiday",  yearly: "12-08", title: "Konstitutsiya kuni" }
];

/* ---------- Podkast sonlari ----------
   Yangi son chiqqanda qatorni qo'shing (eng yangisi tepada):
   { youtubeId: "YouTube havolasidagi ?v= dan keyingi qism", date: "2026-12-20", title: "...", text: "..." } */
export const PODCASTS = [];

/* ---------- Sahifalar ---------- */
export const PAGE_SECTIONS = {
  /* ===== BIZ HAQIMIZDA ===== */
  history: [
    { type: "split", title: "Bitta savoldan boshlangan yo'l",
      image: img("1580582932707-520aed937b7b"), alt: "Doska va partalar turgan yorug' sinfxona",
      text: [
        "Nega o'quvchi darsda faqat tinglashi kerak? Interactive Education shu savoldan boshlangan. Biz o'quvchi gapiradigan, sinab ko'radigan va savol beradigan darslarni tashkil qildik.",
        "O'shandan beri yo'nalishlar ko'paydi va jamoa kengaydi. Asosiy qoidalar esa o'zgarmadi: kichik guruh, amaliy mashg'ulot va har bir o'quvchiga e'tibor."
      ] },
    /* year — ixtiyoriy: yozilmasa, o'rniga tartib raqami chiqadi */
    { type: "timeline", title: "Asosiy bosqichlar", items: [
      { title: "Birinchi til guruhlari", text: "Ingliz va rus tili guruhlari ochildi. Darslar boshidanoq suhbat va amaliyotga qurildi." },
      { title: "Aniq fanlar", text: "Tillar yoniga matematika, fizika va kimyo qo'shildi, olimpiadaga tayyorgarlik boshlandi." },
      { title: "IT yo'nalishi", text: "Frontend va Python kurslari ochildi, o'quvchilar real loyihalar ustida ishlay boshladi." },
      { title: "Abituriyentlar dasturi", text: "Blok fanlar, haftalik sinov testlari va hujjat topshirish bo'yicha maslahatlar bitta dasturga birlashdi." },
      { year: "2026", title: "Chilonzor filiali", text: "6 ta sinf, kompyuter xonasi va kutubxonaga ega ikkinchi filial ochildi.", to: "news/n6" }
    ] },
    { type: "cta", title: "Keyingi bosqichni birga boshlaymiz", text: "Markazga keling, sinflarni ko'ring va ustozlar bilan tanishing.", button: "Ariza topshirish" }
  ],

  director: [
    /* name: "Ism Familiya" va image: "/images/direktor.jpg" yozsangiz, ism va rasm chiqadi */
    { type: "letter", name: "", image: "", role: "Interactive Education direktori",
      title: "Hurmatli ota-onalar, aziz o'quvchilar!",
      text: [
        "Yaxshi dars savol bilan boshlanadi. O'quvchi savol berishdan tortinmasa, xato qilishdan qo'rqmasa, u albatta o'rganadi. Biz sinflarimizda aynan shunday muhitni saqlashga harakat qilamiz.",
        "Guruhlarimiz kichik, shuning uchun ustoz har bir o'quvchining kuchli va zaif tomonini biladi. Natijalar haqida ota-onalarga muntazam xabar beramiz, qiyinchilik sezilsa, uni birgalikda hal qilamiz.",
        "Sizni darslarimizga taklif qilaman. Keling, ustozlar bilan suhbatlashing, birinchi darsni bepul sinab ko'ring va qarorni shundan keyin qabul qiling."
      ],
      closing: "Hurmat bilan," },
    { type: "cards", title: "Sizga va'damiz", items: [
      { icon: "chat",   title: "Ochiq muloqot", text: "Farzandingizning natijalarini yashirmaymiz: yutuqni ham, kamchilikni ham aytamiz." },
      { icon: "target", title: "Aniq reja",     text: "O'quvchi nimani, qachon va nima uchun o'rganishini oldindan biladi." },
      { icon: "users",  title: "Kichik guruh",  text: "Guruhda 8–12 nafargacha o'quvchi bo'ladi, hech kim e'tibordan chetda qolmaydi." }
    ] },
    { type: "cta", title: "Savolingiz bormi?", text: "Bizga yozing yoki qo'ng'iroq qiling — albatta javob beramiz.", button: "Savol yuborish", to: "contact" }
  ],

  mission: [
    { type: "cards", title: "Nima uchun ishlaymiz", items: [
      { icon: "target",  title: "Missiyamiz",         text: "Har bir o'quvchiga sifatli bilim va mustaqil fikrlash ko'nikmasini berish." },
      { icon: "eye",     title: "Kelajak qarashimiz", text: "Zamonaviy kasblar va nufuzli universitetlarga yo'l ochadigan markaz bo'lish." },
      { icon: "sparkle", title: "Shiorimiz",          text: "Bugungi bilim — ertangi yutuq." }
    ] },
    { type: "cards", title: "Qadriyatlarimiz", subtitle: "Har bir darsimiz ortida turgan tamoyillar", items: [
      { icon: "heart",   title: "Hurmat",      text: "Har bir fikr tinglanadi. Darsda savol berish doim rag'batlantiriladi." },
      { icon: "check",   title: "Mas'uliyat",  text: "Va'da qilingan ish o'z vaqtida bajariladi. Bu o'quvchiga ham, ustozga ham tegishli." },
      { icon: "shield",  title: "Halollik",    text: "Natijani borligicha ko'rsatamiz va keyingi qadamni birga rejalaymiz." },
      { icon: "compass", title: "Izlanish",    text: "Tayyor javobni yodlashdan ko'ra, unga qanday yetib borishni o'rgatamiz." },
      { icon: "users",   title: "Hamkorlik",   text: "O'quvchi, ota-ona va ustoz bitta maqsad uchun ishlaydi." },
      { icon: "star",    title: "Intilish",    text: "Har kim o'zining kechagi natijasi bilan bellashadi." }
    ] },
    { type: "split", title: "Bu darsda qanday ko'rinadi",
      image: img("1543269865-cbf427effbad"), alt: "Stol atrofida suhbatlashayotgan yoshlar",
      text: ["Qadriyatlar devordagi yozuv bo'lib qolmasligi uchun ularni oddiy odatlarga aylantiramiz."],
      list: [
        "Dars davomida har bir o'quvchi gapiradi, yozadi va mashq bajaradi",
        "Xato uchun uyaltirilmaydi, u birga tahlil qilinadi",
        "Test natijalari o'quvchi bilan yakka tartibda ko'rib chiqiladi",
        "Darsdan keyin savol berish uchun vaqt ajratiladi"
      ] },
    { type: "cta", title: "Bizga qo'shiling", text: "Bepul sinov darsida bularning hammasini o'zingiz ko'rasiz.", button: "Ariza topshirish" }
  ],

  about: [
    { type: "split", title: "Interaktiv ta'lim — aniq natija",
      image: img("1522202176988-66273c2fd55f"), alt: "O'quvchilar noutbuk atrofida birga shug'ullanmoqda",
      text: [
        "Interactive Education tillar, IT va aniq fanlar bo'yicha kurslar o'tadigan zamonaviy o'quv markazi. Darslar kichik guruhlarda, amaliy mashg'ulotlar asosida olib boriladi.",
        "Har bir o'quvchi darajasini aniqlash testidan o'tadi va shaxsiy o'quv rejasini oladi. Ota-onalar farzandining natijalaridan muntazam xabardor bo'lib boradi."
      ] },
    { type: "stats", title: "Raqamlarda" },
    { type: "directions", title: "Ta'lim yo'nalishlari", subtitle: "O'zingizga mos yo'nalishni tanlang" },
    { type: "cards", title: "O'qish uchun sharoit", items: [
      { icon: "monitor", title: "Interaktiv sinflar",  text: "Interaktiv doska, konditsioner va qulay mebel bilan jihozlangan xonalar." },
      { icon: "code",    title: "Kompyuter xonasi",    text: "Dasturlash darslari va loyiha ishlari uchun alohida xona." },
      { icon: "book",    title: "Kutubxona",           text: "Mutolaa va mustaqil tayyorgarlik uchun tinch joy." },
      { icon: "mapPin",  title: "Qulay joylashuv",     text: "Yunusobodda, Minor metro bekati yonida. Ikkinchi filial — Chilonzorda.", to: "contact" }
    ] },
    { type: "cta", title: "Bepul sinov darsiga yoziling", text: "Darajangizni aniqlaymiz, mos guruhni tanlaymiz va birinchi darsni bepul o'tamiz.", button: "Ariza topshirish" }
  ],

  leadership: [
    /* name va image yozsangiz — ism va rasm chiqadi; teacherId — TEACHERS dagi ustoz */
    { type: "people", title: "Markaz rahbariyati", subtitle: "Kim nima uchun javob beradi va kimga murojaat qilish mumkin", items: [
      { icon: "award", role: "Direktor", name: "", image: "", text: "Markaz rivoji, ta'lim sifati va hamkorlik masalalari.", to: "director" },
      { icon: "calendar", role: "O'quv ishlari bo'yicha direktor o'rinbosari", name: "", image: "", text: "O'quv dasturlari, dars jadvali va ustozlar ishini muvofiqlashtirish." },
      { icon: "graduation", role: "Abituriyentlar dasturi rahbari", teacherId: "t6", text: "Blok fanlar, haftalik sinov testlari va universitet tanlash bo'yicha yo'l-yo'riq." },
      { icon: "edit", role: "Qabul bo'limi", name: "", image: "", text: "Ariza, daraja testi va mos guruhni tanlashda yordam.", to: "register" }
    ] },
    { type: "cta", title: "Rahbariyatga murojaat", text: "Taklif va savollaringizni yozing, ularni mas'ul xodimga yetkazamiz.", button: "Murojaat yuborish", to: "contact" }
  ],

  rules: [
    { type: "cards", title: "To'rt asosiy qoida", items: [
      { icon: "clock", title: "Vaqtida keling",    text: "Darsdan 5–10 daqiqa oldin keling, shunda boshidan hammasi tushunarli bo'ladi." },
      { icon: "heart", title: "Hurmat qiling",     text: "Ustoz, guruhdosh va xodimlar bilan xushmuomala bo'ling." },
      { icon: "edit",  title: "Tayyor bo'ling",    text: "Daftar, darslik va uy vazifasi dars boshida tayyor tursin." },
      { icon: "check", title: "Halol ishlang",     text: "Testda o'z bilimingizga tayaning: shundagina zaif joyingiz ko'rinadi." }
    ] },
    { type: "accordion", title: "Batafsil qoidalar", subtitle: "Mavzuni bosing — tafsilotlar ochiladi", items: [
      { q: "Davomat", list: ["Kela olmasangiz, dars boshlanishidan oldin administratorga xabar bering.", "Qoldirilgan mavzuni ustoz bergan material bo'yicha o'zlashtiring.", "Ketma-ket qoldirilgan darslar haqida ota-onaga xabar beriladi."] },
      { q: "Darsdagi tartib", list: ["Telefon ovozsiz rejimda turadi va faqat ustoz ruxsati bilan ishlatiladi.", "Sinfda ovqatlanilmaydi, suv ichish mumkin.", "Xona va jihozlarni qanday olgan bo'lsangiz, shunday qoldiring."] },
      { q: "Uy vazifasi va testlar", list: ["Uy vazifasi belgilangan muddatda topshiriladi.", "Test natijalari o'quvchi va ota-onaga yuboriladi.", "Natija past bo'lsa, ustoz qo'shimcha reja taklif qiladi."] },
      { q: "Xavfsizlik", list: ["Kichik yoshdagi o'quvchini ota-onasi yoki ishonchli vakili olib ketadi.", "Sog'liq bilan bog'liq muhim holatlarni oldindan ayting.", "Kamsitish va bosim o'tkazishga yo'l qo'yilmaydi."] },
      { q: "Ota-onalar bilan aloqa", list: ["Savollar bo'yicha administrator ish vaqtida doim aloqada.", "Ustoz bilan uchrashuv vaqti oldindan kelishiladi."] }
    ] },
    { type: "cta", title: "Qoidalar bo'yicha savol bormi?", text: "Administratorimiz tushuntirib beradi.", button: "Savol yuborish", to: "contact" }
  ],

  /* ===== QABUL ===== */
  register: [ // forma ostida chiqadi
    { type: "steps", title: "Qabul bosqichlari", items: [
      { title: "Ariza qoldirasiz",   text: "Yuqoridagi formani to'ldiring yoki bizga qo'ng'iroq qiling." },
      { title: "Daraja testi",       text: "Bepul test orqali bilim darajangizni aniqlaymiz." },
      { title: "Sinov darsi",        text: "Birinchi darsga bepul qatnashasiz va ustoz bilan tanishasiz." },
      { title: "Guruhga qo'shilasiz", text: "Qulay jadvalni tanlaysiz va o'quv shartnomasini rasmiylashtirasiz." }
    ] }
  ],

  scholarship: [
    { type: "split", title: "Bilimga intilganlarni qo'llab-quvvatlaymiz",
      image: img("1456513080510-7bf3a84b82f8"), alt: "Stol ustidagi ochiq kitob, daftar va ruchka",
      text: [
        "Stipendiya natijasi yuqori yoki moddiy yordamga muhtoj o'quvchilarga o'qishni davom ettirishga yordam beradi.",
        "Joriy shartlar, o'rinlar soni va stipendiya miqdorini administratorimizdan so'rashingiz mumkin."
      ] },
    { type: "cards", title: "Kimlar ariza berishi mumkin", items: [
      { icon: "award",  title: "Olimpiada g'oliblari",  text: "Fan olimpiadalari va tanlovlarda o'rin olgan o'quvchilar." },
      { icon: "star",   title: "A'lochi o'quvchilar",   text: "Maktabda yoki kursda barqaror yuqori natija ko'rsatganlar." },
      { icon: "heart",  title: "Yordamga muhtojlar",    text: "Ijtimoiy himoyaga muhtoj oilalarning farzandlari." },
      { icon: "users",  title: "Faol yoshlar",          text: "Loyiha, to'garak va ijtimoiy ishlarda faol qatnashadiganlar." }
    ] },
    { type: "steps", title: "Ariza qanday ko'rib chiqiladi", items: [
      { title: "Ariza",    text: "Formani to'ldirib, izohda stipendiya kerakligini yozasiz." },
      { title: "Hujjatlar", text: "Baholar ko'chirmasi, diplom va sertifikatlar nusxasini topshirasiz." },
      { title: "Test va suhbat", text: "Qisqa test topshirasiz va biz bilan suhbatlashasiz." },
      { title: "Natija",   text: "Qarorni telefon yoki Telegram orqali xabar qilamiz." }
    ] },
    { type: "cta", title: "Stipendiyaga ariza bering", text: "Forma ikki daqiqa vaqt oladi, hujjatlarni keyin olib kelasiz.", button: "Ariza topshirish", comment: "Stipendiyaga ariza bermoqchiman" }
  ],

  /* ===== TA'LIM ===== */
  explorers: [
    { type: "split", title: "O'yin orqali birinchi bilimlar", stage: "explorers",
      facts: [["Kimlar uchun", "5–6 yosh"], ["Guruh", "8–12 nafargacha"]],
      text: [
        "Explorers maktabga tayyorlanayotgan bolalar uchun. Bu yoshda bola o'ynab, chizib va savol berib o'rganadi.",
        "Mashg'ulot qisqa qismlarga bo'linadi: harakat, hikoya, chizish va sanash almashib turadi, shuning uchun bola charchamaydi."
      ] },
    { type: "cards", title: "Nimalarni o'rganadi", items: [
      { icon: "book",   title: "Nutq va harflar",            text: "Tovushlarni ajratish, so'z boyligi va ravon gapirish." },
      { icon: "target", title: "Sanoq va mantiq",            text: "Shakllar, miqdorlar va oddiy mantiqiy o'yinlar." },
      { icon: "globe",  title: "Birinchi inglizcha so'zlar", text: "Qo'shiq, o'yin va rasmlar yordamida." },
      { icon: "users",  title: "Birga ishlash",              text: "Navbat kutish, tinglash va o'z fikrini aytish." }
    ] },
    { type: "stages", title: "Keyingi bosqichlar", except: "explorers" },
    { type: "cta", title: "Explorers guruhi haqida bilib oling", text: "Farzandingizning yoshi va qiziqishini yozing, mos guruhni taklif qilamiz.", button: "Ariza topshirish", comment: "Explorers (5–6 yosh) guruhi haqida ma'lumot olmoqchiman" }
  ],
  juniors: [
    { type: "split", title: "Mustahkam poydevor", stage: "juniors",
      facts: [["Kimlar uchun", "1–4-sinf"], ["Guruh", "8–12 nafargacha"]],
      text: [
        "Juniors boshlang'ich sinf o'quvchilari uchun. Maqsad — ravon o'qish, to'g'ri yozish, tez hisoblash va o'qishga qiziqishni saqlab qolish.",
        "Maktabdagi qiyin mavzular sodda misollar bilan tushuntiriladi, bola uy vazifasini mustaqil bajarishga o'rganadi."
      ] },
    { type: "cards", title: "Nimalarni o'rganadi", items: [
      { icon: "book",   title: "O'qish va yozish",   text: "Matnni tushunish, qayta hikoya qilish va xatosiz yozish." },
      { icon: "target", title: "Matematika asoslari", text: "Og'zaki hisob, masala tuzish va yechish." },
      { icon: "globe",  title: "Ingliz va rus tili",  text: "Kundalik so'zlar, qisqa suhbatlar va kitobchalar." },
      { icon: "check",  title: "Mustaqillik",         text: "Vaqtni taqsimlash va ishini o'zi tekshirish." }
    ] },
    { type: "stages", title: "Boshqa bosqichlar", except: "juniors" },
    { type: "cta", title: "Juniors guruhi haqida bilib oling", text: "Farzandingizning sinfi va qaysi fanda yordam kerakligini yozing.", button: "Ariza topshirish", comment: "Juniors (1–4-sinf) guruhi haqida ma'lumot olmoqchiman" }
  ],
  middles: [
    { type: "split", title: "Qiziqishdan ko'nikmaga", stage: "middles",
      facts: [["Kimlar uchun", "5–8-sinf"], ["Guruh", "8–12 nafargacha"]],
      text: [
        "Bu yoshda o'quvchi o'ziga yoqqan yo'nalishni qidiradi. Til, aniq fan yoki dasturlashni sinab ko'rishi uchun sharoit yaratamiz.",
        "Darslar amaliy: loyiha, tajriba va jamoaviy topshiriqlar. Natijalar haqida ota-onaga muntazam xabar beramiz."
      ] },
    { type: "courses", title: "Shu yoshga mos kurslar", ids: ["math", "russian", "python"] },
    { type: "stages", title: "Boshqa bosqichlar", except: "middles" },
    { type: "cta", title: "Qaysi yo'nalish mosligini bilmayapsizmi?", text: "Ariza qoldiring: daraja testi va suhbat orqali birga tanlaymiz.", button: "Ariza topshirish", comment: "Middles (5–8-sinf) uchun yo'nalish tanlashda maslahat kerak" }
  ],
  seniors: [
    { type: "split", title: "Imtihon va kasb sari", stage: "seniors",
      facts: [["Kimlar uchun", "9–11-sinf"], ["Guruh", "8–12 nafargacha"]],
      text: [
        "Seniors yuqori sinf o'quvchilari uchun. Maqsad aniq bo'ladi: kirish imtihoni, til sertifikati yoki birinchi kasb.",
        "O'quvchi diagnostik testdan o'tadi, maqsadini belgilaydi va muntazam sinovlar bilan unga yaqinlashib boradi."
      ] },
    { type: "courses", title: "Shu yoshga mos kurslar", ids: ["abituriyent", "ielts", "frontend", "physics", "chemistry", "korean"] },
    { type: "stages", title: "Oldingi bosqichlar", except: "seniors" },
    { type: "cta", title: "Maqsadingizni yozing", text: "Universitet, ball yoki kasb — qolgan rejani birga tuzamiz.", button: "Ariza topshirish", comment: "Seniors (9–11-sinf) uchun reja tuzishda maslahat kerak" }
  ],

  counselling: [
    { type: "split", title: "O'quvchi yonida bo'lamiz",
      image: img("1551836022-d5d88e9218df"), alt: "Ikki kishi stol atrofida suhbatlashmoqda",
      text: [
        "Ba'zan bahodan ham muhimroq narsalar bor: motivatsiya, vaqtni rejalash, imtihon oldidagi hayajon. School counselling shunday paytda yordam beradi.",
        "Xizmat o'quvchilar va ota-onalar uchun. Suhbat mazmuni sir saqlanadi, faqat bolaning xavfsizligiga tahdid bo'lsa, mas'ul kattalarga xabar beramiz."
      ] },
    { type: "cards", title: "Nimada yordam beramiz", items: [
      { icon: "users",   title: "Moslashish",            text: "Yangi guruh va yangi talablarga ko'nikish." },
      { icon: "star",    title: "Motivatsiya",           text: "Maqsad qo'yish va uni kichik qadamlarga bo'lish." },
      { icon: "clock",   title: "Imtihon hayajoni",      text: "Xotirjam tayyorlanish va testda vaqtni to'g'ri taqsimlash." },
      { icon: "compass", title: "Kasb tanlash",          text: "Qiziqish va kuchli tomonlarga mos yo'nalishni topish." },
      { icon: "chat",    title: "Muloqot",               text: "Tengdoshlar va kattalar bilan munosabatdagi qiyinchiliklar." },
      { icon: "heart",   title: "Ota-onalarga maslahat", text: "Bolani uyda qanday qo'llab-quvvatlash haqida." }
    ] },
    { type: "steps", title: "Qanday ishlaydi", items: [
      { title: "Murojaat",  text: "O'quvchi, ota-ona yoki ustoz administratorga yozadi." },
      { title: "Suhbat",    text: "Qulay vaqtda yakka tartibda uchrashamiz." },
      { title: "Reja",      text: "Nima qilish kerakligini birga kelishib olamiz." },
      { title: "Kuzatuv",   text: "Birozdan keyin natijani ko'rib, rejani to'g'rilaymiz." }
    ] },
    { type: "cta", title: "Suhbatga yoziling", text: "Qisqacha yozing: kim uchun va qaysi masalada yordam kerak.", button: "Murojaat qoldirish", comment: "School counselling: suhbatga yozilmoqchiman" }
  ],

  /* ===== TALABALAR HAYOTI ===== */
  clubs: [
    { type: "photos", title: "To'garaklar", subtitle: "Darsdan tashqari qiziqarli mashg'ulotlar", items: [
      { title: "Suhbat klubi",         image: img("1543269865-cbf427effbad"), alt: "Stol atrofida suhbatlashayotgan yoshlar", text: "Ingliz, rus va koreys tillarida erkin suhbat. Xato qilishdan qo'rqmay gapirasiz." },
      { title: "Dasturlash to'garagi", image: img("1531545514256-b1400bc00f31"), alt: "Noutbuk oldida birga ishlayotgan to'rt yosh", text: "Kichik loyihalar, botlar va saytlar. G'oyangizni jamoa bilan ishlab chiqasiz." },
      { title: "Zakovat",              image: img("1529699211952-734e80c4d42b"), alt: "Taxta ustida turgan shaxmat donalari", text: "Savol-javob bellashuvlari, mantiqiy o'yinlar va shaxmat." },
      { title: "Olimpiada guruhi",     image: img("1456513080510-7bf3a84b82f8"), alt: "Stol ustidagi ochiq kitob, daftar va ruchka", text: "Matematika, fizika va kimyodan nostandart masalalar va musobaqaga tayyorgarlik." }
    ] },
    { type: "cards", title: "Yil davomidagi faoliyatlar", items: [
      { icon: "code",   title: "Hakatonlar",          text: "Jamoa bo'lib qisqa vaqtda tayyor loyiha yaratish.", to: "news/n3" },
      { icon: "school", title: "Ochiq eshiklar kuni", text: "Mehmonlar sinflarni ko'radi va ustozlar bilan tanishadi.", to: "news/n4" },
      { icon: "edit",   title: "Mock-testlar",        text: "Har shanba imtihon sharoitida bepul sinov.", to: "news/n5" }
    ] },
    { type: "cta", title: "To'garakka yoziling", text: "Qaysi to'garak qiziqligini yozing, jadval va bo'sh joylarni aytamiz.", button: "Ariza topshirish", comment: "To'garakka yozilmoqchiman" }
  ],

  council: [
    { type: "split", title: "O'quvchilar ovozi",
      image: img("1517486808906-6ca8b3f04846"), alt: "Yelkama-yelka o'tirgan besh nafar quvnoq yosh",
      text: [
        "O'quvchilar kengashi (Student Union) — markaz hayotini o'quvchilarning o'zi bilan birga tashkil qiladigan jamoa.",
        "Kengash takliflarni yig'adi, tadbirlarni rejalashtiradi va yangi kelganlarga yordam beradi."
      ] },
    { type: "cards", title: "Kengash nima qiladi", items: [
      { icon: "chat",     title: "Takliflar",   text: "O'quvchilarning fikrini rahbariyatga yetkazadi va javobini qaytaradi." },
      { icon: "calendar", title: "Tadbirlar",   text: "O'yinlar, uchrashuvlar va bayramlarni tayyorlaydi.", to: "calendar" },
      { icon: "heart",    title: "Yordam",      text: "Yangi o'quvchini kutib oladi va guruhga qo'shilishiga ko'maklashadi." },
      { icon: "star",     title: "Yetakchilik", text: "A'zolar jamoani boshqarish va omma oldida so'zlashni o'rganadi." }
    ] },
    { type: "steps", title: "Qanday qo'shilish mumkin", items: [
      { title: "Ariza",          text: "O'zingiz haqingizda va nima qilmoqchi ekaningizni yozasiz." },
      { title: "Tanishuv",       text: "Kengash a'zolari bilan uchrashasiz." },
      { title: "Birinchi vazifa", text: "Kichik tadbirda qatnashib, o'zingizni sinab ko'rasiz." }
    ] },
    { type: "cta", title: "Kengashga qo'shiling", text: "G'oyangiz bo'lsa, uni amalga oshirishga yordam beramiz.", button: "Ariza topshirish", comment: "O'quvchilar kengashiga qo'shilmoqchiman" }
  ],

  summer: [
    { type: "split", title: "Yozni foydali o'tkazing",
      image: img("1502086223501-7ea6ecd79368"), alt: "O'rmon yo'lagida sakrab o'ynayotgan bolalar",
      text: [
        "Yozgi dastur qisqa va jonli kurslardan iborat. O'quvchi yil davomida qiynalgan mavzusini mustahkamlaydi yoki yangi yo'nalishni sinab ko'radi.",
        "Guruhlar yosh va darajaga qarab tuziladi."
      ] },
    { type: "cards", title: "Yo'nalishlar", items: [
      { icon: "globe",   title: "Til intensivi",         text: "Har kuni suhbat, film va o'yinlar orqali til mashqi." },
      { icon: "code",    title: "IT loyiha",             text: "Kichik o'yin, bot yoki sayt yaratish." },
      { icon: "target",  title: "Matematika va mantiq",  text: "Yangi o'quv yiliga tayyorgarlik va qiziqarli masalalar." },
      { icon: "sparkle", title: "Kichik tadqiqotchilar", text: "5–10 yoshlilar uchun ijod, tajriba va harakatli o'yinlar." }
    ] },
    { type: "cta", title: "Oldindan yozilib qo'ying", text: "Sanalar va narxlar tasdiqlanishi bilan sizga birinchilar qatorida xabar beramiz.", button: "Ariza topshirish", comment: "Yozgi dasturga oldindan yozilmoqchiman" }
  ],

  /* ===== NATIJALAR ===== */
  admission: [
    { type: "results", title: "Talaba bo'lgan o'quvchilarimiz", show: "admission" },
    { type: "steps", title: "Universitetga tayyorgarlik yo'li", items: [
      { title: "Yo'nalish tanlash",    text: "Diagnostik test va suhbat asosida mos universitet va fakultetni belgilaymiz." },
      { title: "Fanlarni kuchaytirish", text: "Ikki asosiy blok fan va majburiy fanlar bo'yicha reja tuzamiz." },
      { title: "Sinov testlari",       text: "Har hafta DTM formatida test topshirib, xatolarni tahlil qilasiz." },
      { title: "Hujjat topshirish",    text: "Hujjatlarni tayyorlash va muddatlar bo'yicha maslahat beramiz." }
    ] },
    { type: "courses", title: "Yordam beradigan kurslar", ids: ["abituriyent", "ielts", "korean"] },
    { type: "cta", title: "Qaysi universitetni tanlagansiz?", text: "Yozib qoldiring: kerakli fanlar va tayyorgarlik rejasini aytib beramiz.", button: "Ariza topshirish", comment: "Universitetga tayyorlanmoqchiman, reja bo'yicha maslahat kerak" }
  ],
  results: [
    { type: "results", title: "O'quvchilarimiz *natijalari*", subtitle: "Raqamlar o'zi gapiradi: har yili yuzlab o'quvchilarimiz o'z maqsadiga erishadi." },
    { type: "cta", title: "Keyingi natija sizniki bo'lsin", text: "Maqsadingizni ayting, unga olib boradigan rejani birga tuzamiz.", button: "Ariza topshirish" }
  ],
  graduates: [
    { type: "results", title: "Bitiruvchilarimiz bugun", subtitle: "Kimdir talaba, kimdir allaqachon mutaxassis", show: "graduates" },
    { type: "testimonials" },
    { type: "cta", title: "Siz ham bitiruvchimizmisiz?", text: "Yutug'ingizni yozib yuboring, uni shu sahifada ulashamiz.", button: "Hikoyangizni yuboring", to: "contact" }
  ],

  /* ===== YANGILIKLAR ===== */
  podcast: [
    { type: "podcasts" },
    { type: "cards", title: "Nimalar haqida gaplashamiz", items: [
      { icon: "edit",    title: "Imtihon sirlari",  text: "Yuqori ball olganlar qanday tayyorlangani haqida." },
      { icon: "compass", title: "Kasb hikoyalari",  text: "Mutaxassislar o'z ishi va birinchi qadamlari haqida." },
      { icon: "globe",   title: "Til o'rganish",    text: "Ustozlardan har kuni qo'llasa bo'ladigan maslahatlar." },
      { icon: "heart",   title: "Ota-onalar uchun", text: "Bolaning o'qishga qiziqishini qanday saqlash haqida." }
    ] }
  ],

  /* ===== OILA PORTALI ===== */
  family: [
    { type: "cards", title: "Ota-onalar uchun kerakli bo'limlar", subtitle: "Keraklisini bosing", items: [
      { icon: "book",     title: "Kurslar va jadval",   text: "Dars kunlari, vaqti va o'quv dasturi.", to: "courses" },
      { icon: "calendar", title: "Tadbir kalendari",    text: "Testlar, tadbirlar va bayram kunlari.", to: "calendar" },
      { icon: "tag",      title: "Narxlar va to'lov",   text: "Tariflar va to'liq kurs uchun chegirma.", to: "pricing" },
      { icon: "users",    title: "O'qituvchilar",       text: "Farzandingizga kim dars berishini biling.", to: "teachers" },
      { icon: "shield",   title: "Qoidalar",            text: "Davomat, xavfsizlik va darsdagi tartib.", to: "rules" },
      { icon: "chat",     title: "School counselling",  text: "Motivatsiya, hayajon va kasb tanlash bo'yicha yordam.", to: "counselling" },
      { icon: "help",     title: "Savol-javob",         text: "Eng ko'p beriladigan savollarga javoblar.", to: "faq" },
      { icon: "news",     title: "So'nggi yangiliklar", text: "Markazdagi e'lonlar va yutuqlar.", to: "news" },
      { icon: "phone",    title: "Contact us",          text: "Administrator, manzil va ish vaqti.", to: "contact" }
    ] },
    { type: "split", title: "Farzandingiz natijalarini qanday bilasiz",
      image: img("1577896851231-70ef18881754"), alt: "Sinfda qo'l ko'targan o'quvchilar va ustoz",
      text: ["Shaxsiy kabinet hozircha tayyorlanmoqda. U ishga tushguncha natijalar haqida quyidagicha xabar beramiz."],
      list: [
        "Test natijalari va hisobot tarifga qarab har oy yoki har hafta yuboriladi",
        "Davomat haqidagi savollarga administrator ish vaqtida javob beradi",
        "Ustoz bilan uchrashuvni oldindan belgilab olishingiz mumkin"
      ] },
    { type: "cta", title: "Farzandingiz haqida savolingiz bormi?", text: "Yozib qoldiring, shartnomadagi raqamingizga qo'ng'iroq qilib javob beramiz.", button: "Savol yuborish", to: "contact" }
  ]
};
