# Interactive Education — o'quv markazi sayti

React 19 va Vite asosida qurilgan. Ranglar: oq va ko'k. 3 tilda: o'zbekcha, ruscha, inglizcha. Menyudagi har bir band alohida sahifa:

| Menyu | Sahifalar (manzili: `#/` va nomi) |
| --- | --- |
| Bosh sahifa | `home` — slayder, afzalliklar, yangiliklar, savol-javob, forma va xarita |
| Biz haqimizda | `history` · `director` · `mission` · `about` · `leadership` · `teachers` · `rules` |
| Qabul | `register` · `scholarship` |
| Ta'lim | `courses` · `explorers` · `juniors` · `middles` · `seniors` · `counselling` |
| Talabalar hayoti | `clubs` · `council` · `gallery` · `summer` |
| Natijalar | `admission` · `results` · `graduates` |
| Yangiliklar | `news` · `calendar` · `podcast` |
| Contact us · Oila portali | `contact` · `family` |
| Menyudan tashqari | `pricing` · `faq` · `privacy` · `terms` |
| Bitta yangilik, ustoz yoki yo'nalish | `news/n1` · `teachers/t1` · `courses/it` |

"Contact us" yozuvi barcha tillarda bir xil turadi (`src/menu.js` dagi `CONTACT`).
Oldingi bordo dizayn `bordo-dizayn` branch'ida saqlangan.

## Ishga tushirish

```bash
npm install        # faqat birinchi marta
npm run dev        # http://localhost:5173 (port band bo'lsa: npm run dev -- --port 5180)
npm run build      # tayyor sayt dist/ papkasiga yig'iladi
npm run preview    # yig'ilgan saytni ko'rish
```

`dist/` papkasidagi fayllarni istalgan hostingga (Netlify, Vercel, cPanel va h.k.) yuklash mumkin.

## Tuzilma

```
index.html              — SEO va Open Graph
public/                 — favicon (logotip belgisi)
src/
  menu.js               — menyu bandlari va ularning tartibi
  pages.js              — sahifalar ro'yxati: banner ikonkasi va tavsifi
  data.js               — asosiy kontent: kurslar, narxlar, ustozlar, natijalar, galereya, yangiliklar
  data-pages.js         — ichki sahifalar matni: tarix, qoidalar, stipendiya, to'garaklar, kalendar...
  content.js            — ikkala data faylining tanlangan tildagi ko'rinishi (tahrirlanmaydi)
  router.js             — sahifalar almashinuvi (hash: #/courses ...)
  i18n.js               — tillar mexanizmi: t("...") va til almashtirish
  locales/ru.js, en.js  — ruscha va inglizcha tarjimalar
  styles.css            — stillar (ranglar fayl boshidagi :root ichida)
  telegram.js           — Telegram Bot API bilan ishlash
  utils.js              — yordamchi funksiyalar (narx formati, telefon maskasi...)
  hooks/index.js        — useDialog, useCountUp, useSwipe...
  components/           — har bir bo'lim alohida komponent
  components/Brand.jsx  — logotip (SVG): ko'k doira + oq belgi
  App.jsx               — sahifalarni yig'adi, modal va forma o'rtasidagi aloqa
```

## Tillar

Asosiy til — o'zbekcha. Tarjimalar `src/locales/ru.js` va `src/locales/en.js` da: chapda o'zbekcha matn, o'ngda tarjimasi.

- `data.js`, `data-pages.js`, `menu.js` yoki `pages.js` dagi matnni o'zgartirsangiz, ikkala tarjima faylida ham chap tomondagi matnni xuddi shunday yangilang. Aks holda u boshqa tillarda o'zbekcha chiqadi.
- `npm run i18n` — tarjimasi yo'q matnlar ro'yxatini ko'rsatadi.
- Muayyan tildagi havola: `https://sayt.uz/?lang=ru#/courses` yoki `?lang=en`.

## Telegram bot sozlash

1. **BOT_TOKEN:** Telegram'da @BotFather → `/newbot` → bot nomi va username bering → token beriladi.
2. **CHAT_ID:**
   - Shaxsiy chat uchun: botga `/start` yozing, keyin @userinfobot ID raqamingizni ko'rsatadi.
   - Guruh uchun: botni guruhga qo'shib, guruhga xabar yozing, so'ng
     `https://api.telegram.org/bot<TOKEN>/getUpdates` manzilini oching va `"chat":{"id":-100...}` qiymatini oling.
3. `.env.example` faylidan nusxa olib, `.env.local` nomi bilan saqlang va to'ldiring:
   ```
   VITE_TELEGRAM_BOT_TOKEN=7123456789:AAH...
   VITE_TELEGRAM_CHAT_ID=123456789
   ```
4. `npm run dev` ni qayta ishga tushiring.

Bu qiymatlar kiritilmaguncha forma **demo rejimda** ishlaydi: arizalar yuborilmaydi, faqat brauzer konsoliga yoziladi.

> ⚠️ `VITE_` bilan boshlanadigan qiymatlar tayyor saytning JavaScript kodiga qo'shiladi va ularni istalgan odam ko'ra oladi. Shuning uchun bu bot faqat arizalar uchun ishlatilsin. Jiddiyroq loyihada so'rovni o'z serveringiz orqali yuboring.

## Kontentni o'zgartirish

Matnlar ikkita faylda turadi. Komponentlar ma'lumotni o'sha yerdan oladi.

**`src/data.js`:**

| Nima | Qayerda |
|---|---|
| Bosh sahifadagi slaydlar va ular ostidagi tugmalar | `HERO_SLIDES`, `QUICK_LINKS` |
| Markaz nomi, telefon, manzil, xarita, Telegram, ijtimoiy tarmoqlar | `SITE` |
| Bosh ekrandagi raqamlar | `STATS` |
| "Nega biz?" kartalari | `ADVANTAGES` |
| Kurslar va filtrlar | `COURSES`, `COURSE_CATEGORIES` |
| Tariflar va to'liq kurs chegirmasi | `PRICING_PLANS`, `PRICING_DISCOUNT` |
| Ustozlar / Natijalar / Fikrlar | `TEACHERS`, `RESULTS`, `TESTIMONIALS` |
| Galereya (rasm va YouTube video) | `GALLERY`, `GALLERY_CATEGORIES` |
| Yangiliklar · Savol-javob · Maxfiylik va shartlar | `NEWS` · `FAQ` · `LEGAL` |

**`src/data-pages.js`:**

| Nima | Qayerda |
|---|---|
| Menyudagi ichki sahifalar matni (tarix, direktor so'zi, qoidalar, stipendiya...) | `PAGE_SECTIONS` |
| Ta'lim bosqichlari: Explorers, Juniors, Middles, Seniors | `STAGES` |
| Tadbir kalendari | `EVENTS` |
| Podkast sonlari | `PODCASTS` |

Direktor va rahbariyatning ismi bilan rasmi ham shu yerda: `name` va `image` to'ldirilsa, sahifada o'zi chiqadi.

Yangi kurs qo'shilsa, u kartalar ro'yxatida, filtrlarda, formadagi tanlov ro'yxatida va footer'da o'zi paydo bo'ladi.
YouTube video uchun havoladagi `?v=` dan keyingi qismni `youtubeId` ga yozing.
O'z rasmlaringizni `public/images/` papkasiga joylab, `image: "/images/fayl.jpg"` ko'rinishida yozishingiz mumkin.

## GitHub va GitHub Pages

1. GitHub'da yangi bo'sh repo oching (README qo'shmang).
2. Loyiha papkasida:
   ```bash
   git remote add origin https://github.com/<login>/<repo>.git
   git push -u origin main
   ```
3. Repo → **Settings → Pages → Source: GitHub Actions** ni tanlang.
4. Har `main` ga push qilinganda `.github/workflows/deploy.yml` saytni yig'ib
   `https://<login>.github.io/<repo>/` manziliga joylaydi.
5. Telegram forma ishlashi uchun: **Settings → Secrets and variables → Actions**
   bo'limiga `VITE_TELEGRAM_BOT_TOKEN` va `VITE_TELEGRAM_CHAT_ID` qo'shing.

> ⚠️ Diqqat: frontend saytda bot token yig'ilgan JS faylga kiradi va uni har kim
> ko'ra oladi. Shuning uchun alohida, faqat ariza qabul qiluvchi bot ishlating.
> `.env.local` fayli `.gitignore` da — u GitHub'ga yuklanmaydi.
