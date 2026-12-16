/* Tarjimalarni tekshirish: npm run i18n
   t("...") ichidagi, data.js va data-pages.js dagi har bir matn ru.js va en.js da bormi — shuni ko'rsatadi. */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const SRC = path.join(import.meta.dirname, '..', 'src');
const load = (f) => import(pathToFileURL(path.join(SRC, f)));
const keys = new Set(['Du', 'Se', 'Chor', 'Pay', 'Ju', 'Sha', 'Yak']);

// 1) Kod ichidagi t('...') chaqiruvlari
const files = fs.readdirSync(SRC, { recursive: true }).filter((f) => /\.jsx?$/.test(f) && !/locales|i18n|data(-pages)?\.js/.test(f));
for (const f of files) {
  const code = fs.readFileSync(path.join(SRC, f), 'utf8');
  for (const m of code.matchAll(/(?<![\w.])t\(\s*("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/g)) {
    keys.add(m[1].slice(1, -1).replace(/\\(.)/g, '$1'));
  }
}

// 2) data.js va data-pages.js dagi matnlar (texnik maydonlar hisobga olinmaydi)
const SKIP = /^(id|ids|pages|stage|except|show|from|yearly|time|icon|to|href|teacherId|courseId|category|image|thumb|full|videoSrc|type|size|date|youtubeId|telegramUser|telegramChannel|email|phone.*|map.*|socials|schedule|suffix|focus)$/;
const collect = (v, key) => {
  if (typeof v === 'string') { if (/\p{L}/u.test(v) && !SKIP.test(key)) keys.add(v.replace(/^\d+ (oy|daqiqa)$/, '{n} $1')); }
  else if (v && typeof v === 'object' && !SKIP.test(key)) for (const k in v) collect(v[k], Array.isArray(v) ? key : k);
};
collect({ ...(await load('data.js')), ...(await load('data-pages.js')) }, '');

// Barcha tillarda bir xil yoziladigan atamalar
const SAME = /^(Interactive Education|Contact us|Explorers|Juniors|Middles|Seniors|IELTS [\d.]+|TOPIK \d|CELTA|PCAP|Meta Frontend Developer|Senior Developer|Backend Developer|Junior Developer)$/;
let bad = 0;
for (const id of ['ru', 'en']) {
  const dict = (await load(`locales/${id}.js`)).default;
  const missing = [...keys].filter((k) => !(k in dict) && !SAME.test(k));
  const unused = Object.keys(dict).filter((k) => !keys.has(k));
  const vars = (s) => [...new Set(s.match(/\{\w+\}/g))].sort().join();
  const broken = Object.entries(dict).filter(([k, v]) => [v].flatMap((x) => (typeof x === 'object' ? Object.values(x) : x)).some((x) => !x || vars(x) !== vars(k) || x.split('*').length !== k.split('*').length)).map(([k]) => k);
  console.log(`${id}: ${keys.size} matn, tarjimasiz: ${missing.length}, ortiqcha: ${unused.length}, xato: ${broken.length}`);
  missing.forEach((k) => console.log('  yo\'q:     ', k));
  unused.forEach((k) => console.log('  ortiqcha:', k));
  broken.forEach((k) => console.log('  xato:    ', k));
  bad += missing.length + broken.length;
}
process.exit(bad ? 1 : 0);
