import { useId, useState } from 'react';
import { FAQ } from '../content';
import { t } from '../i18n';
import { cx } from '../utils';
import { Reveal, SectionHead } from './common';

/** Ko'p so'raladigan savollar — bir vaqtda bitta javob ochiq turadi */
export default function Faq() {
  const [open, setOpen] = useState(null);
  const uid = useId();

  return (
    <section className="section section--panel" id="faq" data-nav="news" aria-labelledby="faqTitle">
      <div className="container">
        <SectionHead
          id="faqTitle"
          title={t("Ko'p so'raladigan savollar")}
          subtitle={t("Javob topa olmadingizmi? Bizga qo'ng'iroq qiling yoki Telegram'da yozing.")}
        />
        <Reveal as="ul" className="faq">
          {FAQ.map((item, i) => {
            const isOpen = open === i;
            const btnId = `${uid}-q${i}`;
            const panelId = `${uid}-a${i}`;
            return (
              <li key={item.q} className={cx('faq__item', isOpen && 'is-open')}>
                <h3 className="faq__q">
                  <button
                    type="button"
                    id={btnId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span>{item.q}</span>
                    <span className="faq__icon" aria-hidden="true" />
                  </button>
                </h3>
                <div className="faq__a" id={panelId} role="region" aria-labelledby={btnId} inert={!isOpen}>
                  <div><p>{item.a}</p></div>
                </div>
              </li>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
