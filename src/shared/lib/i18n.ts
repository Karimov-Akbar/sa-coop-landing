import { useCallback } from 'react';
import type { Lang, Phrase } from '../config/types';
import { load, save } from './storage';
import { createStore } from './store';

const KEY = 'sacoop.lang';

const lang = createStore<Lang>(load(KEY) === 'ru' ? 'ru' : 'en');

export const getLang = lang.get;

export function setLang(next: Lang) {
  save(KEY, next);
  lang.set(next);
}

export function pick(phrase: Phrase, current: Lang): string {
  return typeof phrase === 'string' ? phrase : phrase[current];
}

export function useLang() {
  const current = lang.useValue();
  const t = useCallback((phrase: Phrase) => pick(phrase, current), [current]);
  return { lang: current, t };
}
