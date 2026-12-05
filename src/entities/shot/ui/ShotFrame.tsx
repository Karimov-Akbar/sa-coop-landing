import { useEffect, useRef, useState } from 'react';
import { site, type Shot } from '@/shared/config';
import { useLang } from '@/shared/lib/i18n';
import { prefersReducedMotion } from '@/shared/lib/platform';
import './ShotFrame.css';

const stillOf = (shot: Shot) => `${site.images.gallery}${shot.file}.webp`;
const clipOf = (shot: Shot) => `${site.images.gallery}${shot.file}.mp4`;

export function ShotMedia({ shot, live, controls = false }: { shot: Shot; live: boolean; controls?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (live && !controls) video.play().catch(() => undefined);
    else if (!controls) video.pause();
  }, [live, controls]);
  if (!shot.animated) return <img className="shot-media" src={stillOf(shot)} alt="" decoding="async" draggable={false} />;
  return (
    <video
      ref={ref}
      className="shot-media"
      src={clipOf(shot)}
      poster={stillOf(shot)}
      muted
      loop
      playsInline
      disablePictureInPicture
      preload={live ? 'auto' : 'none'}
      controls={controls}
    />
  );
}

export function ShotFrame({ shot, onOpen }: { shot: Shot; onOpen: () => void }) {
  const { t } = useLang();
  const ref = useRef<HTMLButtonElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !shot.animated || prefersReducedMotion()) return;
    const watch = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: 0.25 });
    watch.observe(el);
    return () => watch.disconnect();
  }, [shot.animated]);
  return (
    <button ref={ref} type="button" className="mi shot" data-axis="x" aria-label={t(shot.caption)} onClick={onOpen}>
      <ShotMedia shot={shot} live={seen} />
    </button>
  );
}
