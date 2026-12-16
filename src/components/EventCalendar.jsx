import { useState } from 'react';
import { EVENT_TYPES, EVENTS } from '../content';
import { lang, t } from '../i18n';
import { cx, formatDate, formatMonth } from '../utils';
import { Reveal, SectionHead } from './common';
import { Icon } from './Icon';

const WEEKDAYS = [t('Dushanba'), t('Seshanba'), t('Chorshanba'), t('Payshanba'), t('Juma'), t('Shanba'), t('Yakshanba')];
const WEEKDAYS_SHORT = [t('Du'), t('Se'), t('Chor'), t('Pay'), t('Ju'), t('Sha'), t('Yak')];
const UPCOMING_COUNT = 6;
const LOOK_AHEAD_DAYS = 366;

const pad = (n) => String(n).padStart(2, '0');
const toIso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
/** Sana yonidagi hafta kuni: inglizchada doim bosh harf bilan yoziladi */
const weekdayName = (d) => { const name = WEEKDAYS[(d.getDay() + 6) % 7]; return lang === 'en' ? name : name.toLowerCase(); };
const typeLabel = (id) => EVENT_TYPES.find((x) => x.id === id)?.label ?? '';

/** Shu kunga to'g'ri keladigan tadbirlar */
function eventsOn(date) {
  const day = toIso(date);
  const weekday = date.getDay() || 7; // yakshanba — 7
  return EVENTS.filter((e) => e.date === day || e.yearly === day.slice(5) || (e.weekly === weekday && day >= (e.from ?? '')));
}

/** Har bir tadbirning eng yaqin kelgusi sanasi */
function upcoming(today) {
  const found = new Map();
  for (let i = 0; i < LOOK_AHEAD_DAYS && found.size < UPCOMING_COUNT; i++) {
    const date = addDays(today, i);
    for (const e of eventsOn(date)) if (!found.has(e)) found.set(e, date);
  }
  return [...found].slice(0, UPCOMING_COUNT).map(([event, date]) => ({ event, date }));
}

/** Kalendar katakchasidagi yozuv (telefonda — rangli nuqta) */
function Chip({ event }) {
  const className = `cal__event cal__event--${event.type}`;
  const text = <span>{event.time && `${event.time} `}{event.title}</span>;
  return event.to ? <a className={className} href={`#/${event.to}`} title={event.title}>{text}</a> : <span className={className} title={event.title}>{text}</span>;
}

function EventRow({ event, date }) {
  const iso = toIso(date);
  return (
    <li className={cx('event-row', event.to && 'info-card--link')}>
      <span className={`event-row__dot cal__dot--${event.type}`} aria-hidden="true" />
      <div>
        <h3>{event.to ? <a className="card-link" href={`#/${event.to}`}>{event.title}</a> : event.title}</h3>
        <p>
          <time dateTime={iso}>{formatDate(iso)}</time>, {weekdayName(date)}
          {event.time && <> · {event.time}</>} · {typeLabel(event.type)}
        </p>
      </div>
      {event.to && <Icon name="chevronRight" />}
    </li>
  );
}

/** Oylik tadbir kalendari va yaqin tadbirlar ro'yxati (ma'lumot: data-pages.js → EVENTS) */
export default function EventCalendar() {
  const [today] = useState(() => addDays(new Date(), 0)); // bugun, soat 00:00
  const thisMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  const [month, setMonth] = useState(thisMonth);

  const offset = (month.getDay() + 6) % 7; // hafta dushanbadan boshlanadi
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const weeks = Array.from({ length: Math.ceil((offset + daysInMonth) / 7) }, (_, w) => (
    Array.from({ length: 7 }, (_, d) => addDays(month, w * 7 + d - offset))
  ));
  const inMonth = (d) => d.getMonth() === month.getMonth();
  const monthEvents = weeks.flat().filter(inMonth).flatMap((date) => eventsOn(date).map((event) => ({ event, date })));
  const move = (step) => setMonth((m) => new Date(m.getFullYear(), m.getMonth() + step, 1));

  return (
    <>
      <section className="section section--panel" aria-label={t('Tadbir kalendari')}>
        <div className="container">
          <Reveal className="cal">
            <div className="cal__bar">
              <h2 className="cal__title" aria-live="polite">{formatMonth(month)}</h2>
              <div className="cal__nav">
                <button type="button" className="btn btn--primary btn--sm" onClick={() => setMonth(thisMonth)}>{t('Bugun')}</button>
                <button type="button" className="slider-btn" aria-label={t('Oldingi oy')} onClick={() => move(-1)}><Icon name="chevronLeft" /></button>
                <button type="button" className="slider-btn" aria-label={t('Keyingi oy')} onClick={() => move(1)}><Icon name="chevronRight" /></button>
              </div>
            </div>

            <ul className="cal__legend" aria-label={t('Tadbir turlari')}>
              {EVENT_TYPES.map((x) => <li key={x.id}><span className={`cal__dot--${x.id}`} aria-hidden="true" /> {x.label}</li>)}
            </ul>

            <table className="cal__table">
              <thead>
                <tr>{WEEKDAYS.map((d, i) => <th key={d} scope="col"><span className="cal__long">{d}</span><abbr className="cal__short" title={d}>{WEEKDAYS_SHORT[i]}</abbr></th>)}</tr>
              </thead>
              <tbody>
                {weeks.map((week) => (
                  <tr key={toIso(week[0])}>
                    {week.map((date) => {
                      const isToday = date.getTime() === today.getTime();
                      return (
                        <td key={toIso(date)} className={cx(!inMonth(date) && 'is-outside', isToday && 'is-today')}>
                          <time className="cal__num" dateTime={toIso(date)} aria-current={isToday ? 'date' : undefined}>{date.getDate()}</time>
                          {eventsOn(date).map((e) => <Chip key={e.title} event={e} />)}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Telefonda katakchalarga matn sig'maydi — shu oy tadbirlari ro'yxat bo'lib chiqadi */}
            <ul className="event-list cal__month-list">
              {monthEvents.map(({ event, date }) => <EventRow key={toIso(date) + event.title} event={event} date={date} />)}
              {!monthEvents.length && <li className="cal__empty">{t("Bu oyda tadbir yo'q")}</li>}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section section--panel" aria-labelledby="upcomingTitle">
        <div className="container">
          <SectionHead id="upcomingTitle" title={t('Yaqin kunlardagi tadbirlar')} />
          <Reveal as="ul" className="event-list event-list--grid">
            {upcoming(today).map(({ event, date }) => <EventRow key={event.title} event={event} date={date} />)}
          </Reveal>
        </div>
      </section>
    </>
  );
}
