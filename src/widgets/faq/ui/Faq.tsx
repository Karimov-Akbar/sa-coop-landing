import { useState } from 'react';
import { site } from '@/shared/config';
import { useLang } from '@/shared/lib/i18n';
import { Rich } from '@/shared/ui/Rich';
import { Screen } from '@/shared/ui/Screen';
import './Faq.css';

export function Faq() {
  const { t } = useLang();
  const f = site.faq;
  const [open, setOpen] = useState<number | null>(null);
  return (
    <Screen title={t(f.title)} art={f.art}>
      <div className="faq">
        {f.items.map((item, i) => (
          <div key={i} className="faq__item">
            <h2 className="faq__h">
              <button
                type="button"
                className="mi mi--small faq__q"
                aria-expanded={open === i}
                aria-controls={`faq-${i}`}
                data-sound={open === i ? 'back' : 'select'}
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="mi__label">{t(item.q)}</span>
              </button>
            </h2>
            <div id={`faq-${i}`} className="faq__a screen__text" hidden={open !== i}>
              <p>
                <Rich text={t(item.a)} />
              </p>
            </div>
          </div>
        ))}
      </div>
    </Screen>
  );
}
