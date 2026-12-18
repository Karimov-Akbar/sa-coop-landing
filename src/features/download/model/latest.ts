import { useEffect } from 'react';
import { site, type Download, type Release, type ReleaseSection, type Text } from '@/shared/config';
import { createStore } from '@/shared/lib/store';

type Live = Pick<Download, 'version' | 'size' | 'date' | 'file' | 'url' | 'sha256' | 'manual'>;
type Asset = { name?: unknown; size?: unknown; state?: unknown; browser_download_url?: unknown; digest?: unknown } | null;
type Rel = { tag_name?: unknown; published_at?: unknown; body?: unknown; draft?: unknown; prerelease?: unknown; assets?: unknown } | null;

const stemOf = (name: string) => name.replace(/\.[^.]+$/, '');
const repoOf = (item: Download) => /^https:\/\/github\.com\/([\w.-]+\/[\w.-]+)\/releases$/.exec(item.releases)?.[1];

const live = createStore<Partial<Record<Download['id'], Live>>>({});
const notes = createStore<Partial<Record<Download['id'], Release>>>({});
const lists = createStore<Partial<Record<Download['id'], Release[]>>>({});
const asked = new Set<Download['id']>();

function sectionsOf(text: string): ReleaseSection[] {
  const sections: ReleaseSection[] = [];
  for (const line of text.split(/\r?\n/)) {
    const heading = /^#{1,6}\s+(.+?)\s*$/.exec(line)?.[1];
    const bullet = /^[-*+]\s+(.+?)\s*$/.exec(line)?.[1];
    if (heading) sections.push({ title: heading, items: [] });
    else if (bullet) sections.at(-1)?.items.push(bullet);
  }
  return sections.filter((section) => section.items.length && !/^(установк|install)/i.test(section.title));
}

function entryOf(item: Download, rel: Rel): Release | null {
  if (!rel || rel.draft === true || rel.prerelease === true) return null;
  const version = typeof rel.tag_name === 'string' ? /^v?(\d+(?:\.\d+)+)$/.exec(rel.tag_name)?.[1] : undefined;
  const date = typeof rel.published_at === 'string' ? /^\d{4}-\d{2}-\d{2}/.exec(rel.published_at)?.[0] : undefined;
  if (!version || !date) return null;
  const sections = sectionsOf(typeof rel.body === 'string' ? rel.body : '');
  const ru = sections.filter((section) => /[а-яё]/i.test(section.title));
  const en = sections.filter((section) => !ru.includes(section));
  const url = `${item.releases}/tag/${String(rel.tag_name)}`;
  return { version, date, url, items: { ru: [], en: [] }, sections: { ru, en } };
}

function sizeOf(bytes: number): Text {
  const { mb, gb } = site.downloads.units;
  const mib = bytes / 2 ** 20;
  const big = mib >= 1024;
  const n = big ? Math.round(mib / 102.4) / 10 : Math.round(mib);
  const unit = big ? gb : mb;
  return { ru: `${n.toLocaleString('ru')} ${unit.ru}`, en: `${n.toLocaleString('en')} ${unit.en}` };
}

async function fetchLatest(item: Download): Promise<Live | null> {
  const repo = repoOf(item);
  if (!repo) return null;
  const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`);
  if (!res.ok) return null;
  const rel = (await res.json()) as Rel;
  const entry = entryOf(item, rel);
  if (!rel || !entry || !Array.isArray(rel.assets)) return null;
  notes.set({ ...notes.get(), [item.id]: entry });
  const { version, date } = entry;
  const pick = (file: string) => {
    const [head, tail] = stemOf(file).split(item.version);
    const fits = (name: string) => {
      const stem = stemOf(name);
      if (tail === undefined) return stem === head;
      const middle = stem.slice(head.length, stem.length - tail.length);
      return stem.startsWith(head) && stem.endsWith(tail) && /^\d+(\.\d+)+$/.test(middle);
    };
    const fitting = (rel.assets as Asset[]).filter((a) => typeof a?.name === 'string' && fits(a.name));
    const asset = fitting.find((a) => a?.name === file) ?? fitting[0];
    const url = asset?.browser_download_url;
    if (asset?.state !== 'uploaded' || typeof asset.size !== 'number' || typeof url !== 'string') return null;
    const link = new URL(url);
    const download = `/${repo}/releases/download/`.toLowerCase();
    if (link.origin !== 'https://github.com' || !link.pathname.toLowerCase().startsWith(download)) return null;
    return { asset, size: asset.size, url: link.href };
  };
  const main = pick(item.file);
  if (!main) return null;
  const sha256 = typeof main.asset.digest === 'string' ? /^sha256:([0-9a-f]{64})$/.exec(main.asset.digest)?.[1] : undefined;
  const extra = item.manual?.file ? pick(item.manual.file) : null;
  const manual = item.manual && extra ? { ...item.manual, url: extra.url } : item.manual;
  return { version, date, size: sizeOf(main.size), file: String(main.asset.name), url: main.url, sha256, manual };
}

async function fetchHistory(item: Download): Promise<Release[] | null> {
  const repo = repoOf(item);
  if (!repo) return null;
  const res = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=100`);
  if (!res.ok) return null;
  const list: unknown = await res.json();
  if (!Array.isArray(list)) return null;
  return list
    .map((rel) => entryOf(item, rel as Rel))
    .filter((entry): entry is Release => entry !== null)
    .sort((a, b) => b.version.localeCompare(a.version, 'en', { numeric: true }));
}

let started = false;

export function fetchLatestReleases() {
  if (started) return;
  started = true;
  for (const item of site.downloads.items) {
    fetchLatest(item)
      .then((got) => got && live.set({ ...live.get(), [item.id]: got }))
      .catch(() => undefined);
  }
}

export const useDownload = (item: Download): Download => ({ ...item, ...live.useValue()[item.id] });

export const useRelease = (id: Download['id']): Release | undefined => notes.useValue()[id];

export function useReleases(id: Download['id']): Release[] | undefined {
  useEffect(() => {
    const item = site.downloads.items.find((it) => it.id === id);
    if (!item || asked.has(id)) return;
    asked.add(id);
    fetchHistory(item)
      .then((got) => got?.length && lists.set({ ...lists.get(), [id]: got }))
      .catch(() => undefined);
  }, [id]);
  return lists.useValue()[id];
}
