/* =========================================================================
   TELEGRAM BOT SOZLAMALARI
   Token va chat ID loyiha ildizidagi .env.local faylidan olinadi:
     VITE_TELEGRAM_BOT_TOKEN=7123456789:AAH...
     VITE_TELEGRAM_CHAT_ID=123456789
   Qanday olish — README.md ga qarang. .env.local o'zgarsa, `npm run dev` ni qayta ishga tushiring.
   Diqqat: VITE_ bilan boshlanadigan qiymatlar brauzer kodiga kiradi va ko'rinadi.
   Ular kiritilmagan bo'lsa, forma DEMO rejimda ishlaydi.
   ========================================================================= */
import { SITE } from './data';
import { lang } from './i18n';

export const BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN || '';
export const CHAT_ID = import.meta.env.VITE_TELEGRAM_CHAT_ID || '';

const isConfigured = () => Boolean(BOT_TOKEN && CHAT_ID);

/** Telegram HTML rejimi uchun maxsus belgilarni xavfsizlash */
const esc = (v = '') => String(v).replace(/[&<>]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[ch]));

export function buildTelegramMessage(d) {
  const date = new Date().toLocaleString('ru-RU', { dateStyle: 'short', timeStyle: 'short' });
  return [
    `🎓 <b>Yangi ariza — ${esc(SITE.name)}</b>`,
    '',
    `👤 <b>Ism:</b> ${esc(d.name)}`,
    `📞 <b>Telefon:</b> ${esc(d.phone)}`,
    `🎂 <b>Yosh:</b> ${esc(d.age)}`,
    `📚 <b>Kurs:</b> ${esc(d.course)}`,
    `🕐 <b>Qulay vaqt:</b> ${esc(d.time)}`,
    ...(d.comment ? [`💬 <b>Izoh:</b> ${esc(d.comment)}`] : []),
    '',
    `🗓 ${date} · 🌐 Sayt orqali (${lang.toUpperCase()})`
  ].join('\n');
}

/** Bosh sahifadagi "Biz bilan bog'lanish" formasi uchun xabar */
export function buildContactMessage(d) {
  return [
    `✉️ <b>Yangi xabar — ${esc(SITE.name)}</b>`,
    '',
    `👤 <b>Ism:</b> ${esc(d.name.trim())}`,
    `📧 <b>Email:</b> ${esc(d.email.trim())}`,
    `📞 <b>Telefon:</b> ${esc(d.phone)}`,
    `💬 <b>Xabar:</b> ${esc(d.message.trim())}`,
    '',
    `🌐 Sayt tili: ${lang.toUpperCase()}`
  ].join('\n');
}

export async function sendToTelegram(text) {
  if (!isConfigured()) {
    console.warn('[Demo] VITE_TELEGRAM_BOT_TOKEN / VITE_TELEGRAM_CHAT_ID sozlanmagan. Xabar yuborilmadi:\n' + text);
    await new Promise((r) => setTimeout(r, 1200));
    return;
  }
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: CHAT_ID, text, parse_mode: 'HTML', disable_web_page_preview: true }),
      signal: controller.signal
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || !json.ok) throw new Error(json.description || `HTTP ${res.status}`);
  } finally {
    clearTimeout(timeout);
  }
}
