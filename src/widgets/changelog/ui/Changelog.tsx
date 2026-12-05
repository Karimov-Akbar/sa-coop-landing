import { useState, type KeyboardEvent } from 'react';
import { ReleaseCard } from '@/entities/release';
import { useRelease, useReleases } from '@/features/download';
import { site, type PlatformId, type Release } from '@/shared/config';
import { formatDate } from '@/shared/lib/format';
import { useLang } from '@/shared/lib/i18n';
import type { Os } from '@/shared/lib/platform';
import { play } from '@/shared/lib/sfx';
import { Screen } from '@/shared/ui/Screen';
import './Changelog.css';

export function Changelog({ os }: { os: Os }) {
  const { t, lang } = useLang();
  const c = site.changelog;
  const [tab, setTab] = useState<PlatformId>(os === 'android' ? 'android' : 'pc');
  const [all, setAll] = useState(false);
  const [picked, setOpen] = useState<string | null>();
  const spare = c.items[tab];
  const fresh = useRelease(tab);
  const github = useReleases(tab);
  const isNew = fresh && fresh.version.localeCompare(spare[0]?.version ?? '', 'en', { numeric: true }) > 0;
  const known = spare.map((r) => (fresh && r.version === fresh.version ? { ...r, sections: fresh.sections } : r));
  const withOwn = (r: Release) => {
    const own = spare.find((it) => it.version === r.version);
    return own ? { ...r, note: own.note, items: own.items } : r;
  };
  const items = github?.map(withOwn) ?? (fresh && isNew ? [fresh, ...known] : known);
  const open = picked === undefined ? items[0]?.version : picked;
  const shown = all ? items : items.slice(0, c.shown);
  const name = tab === 'android' ? 'SA:COOP Android' : 'SA:COOP';
  const flip = () => {
    setTab(tab === 'pc' ? 'android' : 'pc');
    setAll(false);
    setOpen(undefined);
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    play('select');
    flip();
  };
  return (
    <Screen title={t(c.title)} art={c.art}>
      <button
        type="button"
        className="mi mi--row"
        data-help="change"
        aria-controls="releases"
        onClick={flip}
        onKeyDown={onKeyDown}
      >
        <span className="mi__label">{t(c.platform)}</span>
        <span className="mi__value">{t(c.names[tab])}</span>
      </button>
      <ul id="releases" className="slots" role="list">
        {shown.map((release, i) => {
          const on = open === release.version;
          return (
            <li key={release.version}>
              <button
                type="button"
                className="mi mi--row slots__slot"
                aria-expanded={on}
                aria-controls={`release-${i}`}
                data-sound={on ? 'back' : 'select'}
                onClick={() => setOpen(on ? null : release.version)}
              >
                <span className="mi__label">
                  {i + 1}: {name} {release.version}
                </span>
                <span className="mi__value">
                  <time dateTime={release.date}>{formatDate(release.date, lang)}</time>
                </span>
              </button>
              <div id={`release-${i}`} hidden={!on}>
                <ReleaseCard release={release} />
              </div>
            </li>
          );
        })}
      </ul>
      {items.length > c.shown && (
        <button
          type="button"
          className="mi mi--small slots__more"
          aria-expanded={all}
          data-sound={all ? 'back' : 'select'}
          onClick={() => setAll(!all)}
        >
          <span className="mi__label">{t(all ? site.ui.showLess : site.ui.showMore)}</span>
        </button>
      )}
    </Screen>
  );
}
