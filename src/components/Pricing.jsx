import { useState } from 'react';
import { PRICING_DISCOUNT, PRICING_PLANS } from '../data';
import { cx, formatNumber } from '../utils';
import { Reveal, SectionHead } from './common';
import { Icon, IconSlot } from './Icon';

function PlanPrice({ plan, billing }) {
  if (billing === 'monthly') {
    return (
      <>
        <span className="plan__old" />
        <div className="plan__amount">{formatNumber(plan.monthly)} <small style={{ fontSize: '.5em' }}>so'm</small></div>
        <span className="plan__period">oyiga · {plan.durationMonths} oylik kurs</span>
      </>
    );
  }
  const full = plan.monthly * plan.durationMonths;
  const discounted = Math.round((full * (1 - PRICING_DISCOUNT / 100)) / 1000) * 1000;
  return (
    <>
      <span className="plan__old">{formatNumber(full)} so'm</span>
      <div className="plan__amount">{formatNumber(discounted)} <small style={{ fontSize: '.5em' }}>so'm</small></div>
      <span className="plan__period">to'liq kurs · {plan.durationMonths} oy</span><br />
      <span className="plan__save">Tejaysiz: {formatNumber(full - discounted)} so'm</span>
    </>
  );
}

function PlanCard({ plan, index, billing, changed, onChoose }) {
  return (
    <Reveal as="article" className={cx('plan', plan.popular && 'plan--popular')} delay={index * 0.1} aria-label={`${plan.name} tarifi`}>
      {plan.popular && <span className="plan__ribbon"><Icon name="sparkle" /> Eng mashhur</span>}
      <h3 className="plan__name">{plan.name}</h3>
      <p className="plan__desc">{plan.description}</p>
      {/* key o'zgarganda narx bloki qayta chiziladi va animatsiya ishlaydi */}
      <div key={billing} className={cx('plan__price', changed && 'is-updating')} aria-live="polite">
        <PlanPrice plan={plan} billing={billing} />
      </div>
      <div className="plan__facts">
        <div className="plan__fact"><strong>{plan.lessonsPerWeek} ta dars</strong>haftasiga</div>
        <div className="plan__fact"><strong>{plan.lessonLength}</strong>har bir dars</div>
      </div>
      <ul className="plan__features">
        {plan.features.map((f) => (
          <li key={f.text} className={`plan__feature plan__feature--${f.included ? 'yes' : 'no'}`}>
            <IconSlot name={f.included ? 'check' : 'x'} className="plan__feature-icon" />
            <span><span className="visually-hidden">{f.included ? 'Mavjud: ' : 'Mavjud emas: '}</span>{f.text}</span>
          </li>
        ))}
      </ul>
      <button type="button" className={cx('btn btn--block btn--lg', plan.popular ? 'btn--accent' : 'btn--outline')} onClick={() => onChoose(plan)}>
        Tarifni tanlash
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
    const mode = billing === 'monthly' ? "oylik to'lov" : "to'liq kurs uchun to'lov";
    onChoosePlan(`Tanlangan tarif: ${plan.name} (${mode})`);
  };

  return (
    <section className="section" id="pricing" data-nav="pricing" aria-labelledby="pricingTitle">
      <div className="container">
        <SectionHead
          id="pricingTitle"
          eyebrow="Narxlar va davomiylik"
          title={<>O'zingizga mos <span className="text-brand">tarifni</span> tanlang</>}
          subtitle={<>Yashirin to'lovlarsiz. To'liq kurs uchun bir martalik to'lovda — <strong>{PRICING_DISCOUNT}%</strong> chegirma.</>}
        />

        <Reveal className="billing-toggle" role="group" aria-label="To'lov turi">
          <button type="button" className={cx('billing-toggle__btn', billing === 'monthly' && 'is-active')} aria-pressed={billing === 'monthly'} onClick={() => switchTo('monthly')}>
            Oylik to'lov
          </button>
          <button type="button" className={cx('billing-toggle__btn', billing === 'course' && 'is-active')} aria-pressed={billing === 'course'} onClick={() => switchTo('course')}>
            Kurs bo'yicha <span className="billing-toggle__badge">-{PRICING_DISCOUNT}%</span>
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
