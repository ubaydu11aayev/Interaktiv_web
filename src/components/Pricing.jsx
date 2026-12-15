import { useState } from 'react';
import { PRICING_DISCOUNT, PRICING_PLANS } from '../content';
import { t } from '../i18n';
import { cx, formatNumber } from '../utils';
import { Reveal, Rich, SectionHead } from './common';
import { Icon, IconSlot } from './Icon';

function PlanPrice({ plan, billing }) {
  if (billing === 'monthly') {
    return (
      <>
        <span className="plan__old" />
        <div className="plan__amount">{formatNumber(plan.monthly)} <small style={{ fontSize: '.5em' }}>{t("so'm")}</small></div>
        <span className="plan__period">{t('oyiga · {n} oylik kurs', { n: plan.durationMonths })}</span>
      </>
    );
  }
  const full = plan.monthly * plan.durationMonths;
  const discounted = Math.round((full * (1 - PRICING_DISCOUNT / 100)) / 1000) * 1000;
  return (
    <>
      <span className="plan__old">{formatNumber(full)} {t("so'm")}</span>
      <div className="plan__amount">{formatNumber(discounted)} <small style={{ fontSize: '.5em' }}>{t("so'm")}</small></div>
      <span className="plan__period">{t("to'liq kurs · {n} oy", { n: plan.durationMonths })}</span><br />
      <span className="plan__save">{t("Tejaysiz: {sum} so'm", { sum: formatNumber(full - discounted) })}</span>
    </>
  );
}

function PlanCard({ plan, index, billing, changed, onChoose }) {
  return (
    <Reveal as="article" className={cx('plan', plan.popular && 'plan--popular')} delay={index * 0.1} aria-label={t('{name} tarifi', { name: plan.name })}>
      {plan.popular && <span className="plan__ribbon"><Icon name="sparkle" /> {t('Eng mashhur')}</span>}
      <h3 className="plan__name">{plan.name}</h3>
      <p className="plan__desc">{plan.description}</p>
      {/* key o'zgarganda narx bloki qayta chiziladi va animatsiya ishlaydi */}
      <div key={billing} className={cx('plan__price', changed && 'is-updating')} aria-live="polite">
        <PlanPrice plan={plan} billing={billing} />
      </div>
      <div className="plan__facts">
        <div className="plan__fact"><strong>{t('{n} ta dars', { n: plan.lessonsPerWeek })}</strong>{t('haftasiga')}</div>
        <div className="plan__fact"><strong>{plan.lessonLength}</strong>{t('har bir dars')}</div>
      </div>
      <ul className="plan__features">
        {plan.features.map((f) => (
          <li key={f.text} className={`plan__feature plan__feature--${f.included ? 'yes' : 'no'}`}>
            <IconSlot name={f.included ? 'check' : 'x'} className="plan__feature-icon" />
            <span><span className="visually-hidden">{f.included ? t('Mavjud') : t('Mavjud emas')}: </span>{f.text}</span>
          </li>
        ))}
      </ul>
      <button type="button" className={cx('btn btn--block btn--lg', plan.popular ? 'btn--accent' : 'btn--outline')} onClick={() => onChoose(plan)}>
        {t('Tarifni tanlash')}
      </button>
    </Reveal>
  );
}

export default function Pricing({ onChoosePlan }) {
  const [billing, setBilling] = useState('monthly');
  const [changed, setChanged] = useState(false);

  const switchTo = (mode) => {
    if (mode === billing) return;
    setBilling(mode);
    setChanged(true);
  };

  const choose = (plan) => {
    const mode = billing === 'monthly' ? t("oylik to'lov") : t("to'liq kurs uchun to'lov");
    onChoosePlan(t('Tanlangan tarif: {name} ({mode})', { name: plan.name, mode }));
  };

  return (
    <section className="section section--panel" id="pricing" data-nav="pricing" aria-labelledby="pricingTitle">
      <div className="container">
        <SectionHead
          id="pricingTitle"
          title={<Rich text={t("O'zingizga mos *tarifni* tanlang")} />}
          subtitle={t("Yashirin to'lovlarsiz. To'liq kurs uchun bir martalik to'lovda — {n}% chegirma.", { n: PRICING_DISCOUNT })}
        />

        <Reveal className="billing-toggle" role="group" aria-label={t("To'lov turi")}>
          <button type="button" className={cx('billing-toggle__btn', billing === 'monthly' && 'is-active')} aria-pressed={billing === 'monthly'} onClick={() => switchTo('monthly')}>
            {t("Oylik to'lov")}
          </button>
          <button type="button" className={cx('billing-toggle__btn', billing === 'course' && 'is-active')} aria-pressed={billing === 'course'} onClick={() => switchTo('course')}>
            {t("Kurs bo'yicha")} <span className="billing-toggle__badge">-{PRICING_DISCOUNT}%</span>
          </button>
        </Reveal>

        <div className="pricing-grid">
          {PRICING_PLANS.map((plan, i) => (
            <PlanCard key={plan.id} plan={plan} index={i} billing={billing} changed={changed} onChoose={choose} />
          ))}
        </div>
      </div>
    </section>
  );
}
