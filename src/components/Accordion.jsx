import { useId, useState } from 'react';
import { cx } from '../utils';
import { Reveal } from './common';

/** Ochiladigan ro'yxat — bir vaqtda bittasi ochiq turadi. items: { q, a } yoki { q, list: [] } */
export default function Accordion({ items }) {
  const [open, setOpen] = useState(null);
  const uid = useId();

  return (
    <Reveal as="ul" className="faq">
      {items.map((item, i) => {
        const isOpen = open === i;
        const btnId = `${uid}-q${i}`;
        const panelId = `${uid}-a${i}`;
        return (
          <li key={item.q} className={cx('faq__item', isOpen && 'is-open')}>
            <h3 className="faq__q">
              <button type="button" id={btnId} aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpen(isOpen ? null : i)}>
                <span>{item.q}</span>
                <span className="faq__icon" aria-hidden="true" />
              </button>
            </h3>
            <div className="faq__a" id={panelId} role="region" aria-labelledby={btnId} inert={!isOpen}>
              <div>
                {item.a && <p>{item.a}</p>}
                {item.list && <ul className="faq__list">{item.list.map((x) => <li key={x}>{x}</li>)}</ul>}
              </div>
            </div>
          </li>
        );
      })}
    </Reveal>
  );
}
