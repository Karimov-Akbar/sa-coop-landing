import { useLayoutEffect, useRef, type KeyboardEvent, type PointerEvent } from 'react';
import { ShotMedia } from '@/entities/shot';
import { site, type Shot } from '@/shared/config';
import { useLang } from '@/shared/lib/i18n';
import { prefersReducedMotion } from '@/shared/lib/platform';
import { play } from '@/shared/lib/sfx';
import { Dialog } from '@/shared/ui/Dialog';
import './Lightbox.css';

type Props = { items: Shot[]; index: number | null; onIndex: (index: number | null) => void };

export function Lightbox({ items, index, onIndex }: Props) {
  const { t } = useLang();
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const shot = index === null ? undefined : items[index];
  const nextRef = useRef<HTMLButtonElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const isOpen = !!shot;
  useLayoutEffect(() => {
    if (isOpen) nextRef.current?.focus();
  }, [isOpen]);
  useLayoutEffect(() => {
    const bar = barRef.current;
    const dialog = bar?.closest('dialog');
    if (!isOpen || !bar || !dialog) return;
    const fit = () => {
      bar.classList.remove('is-tight');
      const style = getComputedStyle(bar);
      const widths = [...bar.children].map((el) => el.getBoundingClientRect().width);
      const need = widths.reduce((sum, w) => sum + w, 0) + parseFloat(style.columnGap) * (widths.length - 1);
      const room = bar.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      bar.classList.toggle('is-tight', need > room);
    };
    fit();
    const watch = new ResizeObserver(fit);
    watch.observe(dialog);
    void document.fonts.ready.then(() => dialog.open && fit());
    return () => watch.disconnect();
  }, [isOpen]);

  const go = (step: number) => {
    if (index === null) return;
    play('highlight');
    onIndex((index + step + items.length) % items.length);
  };
  const close = () => {
    play('back');
    onIndex(null);
  };
  const onKeyDown = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      go(e.key === 'ArrowRight' ? 1 : -1);
    }
  };
  const onPointerUp = (e: PointerEvent) => {
    const from = swipe.current;
    swipe.current = null;
    if (!from) return;
    const dx = e.clientX - from.x;
    const dy = e.clientY - from.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
  };

  return (
    <Dialog open={!!shot} onClose={close} className="lightbox" label={shot && t(shot.caption)} onKeyDown={onKeyDown}>
      {shot && index !== null && (
        <figure
          className="lightbox__figure"
          onPointerDown={(e) => {
            swipe.current = { x: e.clientX, y: e.clientY };
          }}
          onPointerUp={onPointerUp}
          onPointerCancel={() => {
            swipe.current = null;
          }}
        >
          <div className="lightbox__frame">
            <ShotMedia key={index} shot={shot} live controls={prefersReducedMotion()} />
          </div>
          <figcaption className="lightbox__count edge">
            {index + 1} / {items.length}
          </figcaption>
        </figure>
      )}
      <div ref={barRef} className="lightbox__bar">
        <button type="button" className="mi mi--small lightbox__step lightbox__step--prev" data-sound="none" onClick={() => go(-1)}>
          <span className="mi__label">{t(site.ui.prev)}</span>
        </button>
        <button type="button" className="mi mi--small" data-sound="none" onClick={close}>
          <span className="mi__label">{t(site.ui.close)}</span>
        </button>
        <button ref={nextRef} type="button" className="mi mi--small lightbox__step" data-sound="none" onClick={() => go(1)}>
          <span className="mi__label">{t(site.ui.next)}</span>
        </button>
      </div>
    </Dialog>
  );
}

