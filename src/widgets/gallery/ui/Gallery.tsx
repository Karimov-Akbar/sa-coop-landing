import { useState, type KeyboardEvent } from 'react';
import { ShotFrame } from '@/entities/shot';
import { Lightbox } from '@/features/lightbox';
import { isSet, site, type PlatformId } from '@/shared/config';
import { useLang } from '@/shared/lib/i18n';
import { play } from '@/shared/lib/sfx';
import { Screen } from '@/shared/ui/Screen';
import './Gallery.css';

type Filter = 'all' | PlatformId;
const FILTERS: Filter[] = ['all', 'pc', 'android'];

export function Gallery() {
  const { t } = useLang();
  const g = site.gallery;
  const [filter, setFilter] = useState<Filter>('all');
  const [count, setCount] = useState(g.step);
  const [index, setIndex] = useState<number | null>(null);
  const items = g.items.filter((shot) => filter === 'all' || shot.platform === filter);
  const all = count >= items.length;

  const turn = (by: number) => {
    setFilter(FILTERS[(FILTERS.indexOf(filter) + by + FILTERS.length) % FILTERS.length]);
    setCount(g.step);
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    play('select');
    turn(e.key === 'ArrowRight' ? 1 : -1);
  };

  return (
    <Screen title={t(g.title)} art={g.art}>
      <button type="button" className="mi mi--row" data-help="change" onClick={() => turn(1)} onKeyDown={onKeyDown}>
        <span className="mi__label">{t(g.show)}</span>
        <span className="mi__value">{t(filter === 'all' ? g.all : g.platform[filter])}</span>
      </button>
      {isSet(g.youtube.id) && <Video id={g.youtube.id} title={t(g.youtube.title)} />}
      <ul className="gallery" role="list">
        {items.slice(0, count).map((shot, i) => (
          <li key={shot.file}>
            <ShotFrame shot={shot} onOpen={() => setIndex(i)} />
          </li>
        ))}
      </ul>
      {items.length > g.step && (
        <button
          type="button"
          className="mi mi--small gallery__more"
          data-sound={all ? 'back' : 'select'}
          onClick={() => setCount(all ? g.step : count + g.step)}
        >
          <span className="mi__label">{t(all ? site.ui.showLess : site.ui.showMore)}</span>
        </button>
      )}
      <Lightbox items={items} index={index} onIndex={setIndex} />
    </Screen>
  );
}

function Video({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false);
  const key = encodeURIComponent(id);
  if (playing) {
    return (
      <div className="video">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${key}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      </div>
    );
  }
  return (
    <a
      className="mi video video--poster"
      href={`https://www.youtube.com/watch?v=${key}`}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => {
        if (!location.protocol.startsWith('http')) return;
        e.preventDefault();
        setPlaying(true);
      }}
    >
      <img src={`https://i.ytimg.com/vi/${key}/hqdefault.jpg`} alt="" loading="lazy" />
      <span className="video__title edge">{title}</span>
    </a>
  );
}
