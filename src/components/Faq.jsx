import { FAQ } from '../content';
import { t } from '../i18n';
import Accordion from './Accordion';
import { SectionHead } from './common';

/** Ko'p so'raladigan savollar */
export default function Faq() {
  return (
    <section className="section section--panel" id="faq" aria-labelledby="faqTitle">
      <div className="container">
        <SectionHead
          id="faqTitle"
          title={t("Ko'p so'raladigan savollar")}
          subtitle={t("Javob topa olmadingizmi? Bizga qo'ng'iroq qiling yoki Telegram'da yozing.")}
        />
        <Accordion items={FAQ} />
      </div>
    </section>
  );
}
