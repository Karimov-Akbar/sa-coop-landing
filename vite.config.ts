import { defineConfig, type HtmlTagDescriptor, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { site } from './src/shared/config/site.ts';
import { isSet } from './src/shared/config/types.ts';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function siteMeta(): Plugin {
  const base = isSet(site.siteUrl) ? site.siteUrl.replace(/\/+$/, '') + '/' : '';
  const { title, description, ogImage } = site.meta;
  const meta = (attr: 'name' | 'property', key: string, content: string): HtmlTagDescriptor => ({
    tag: 'meta',
    attrs: { [attr]: key, content: esc(content) },
    injectTo: 'head',
  });
  const links = site.downloads.items
    .map((d) => `<a href="${esc(d.url)}">${esc(d.button.en)} / ${esc(d.button.ru)}</a>`)
    .join('<br>');
  const noscript =
    `<div class="noscript"><img src="${esc(site.images.logo)}" alt="SA:COOP" width="464" height="138">` +
    `<p>${esc(description.en)}</p><p lang="ru">${esc(description.ru)}</p><p>${links}</p>` +
    `<p>This page needs JavaScript. <span lang="ru">Для этой страницы нужен JavaScript.</span></p></div>`;

  return {
    name: 'site-meta',
    transformIndexHtml: {
      order: 'post',
      handler: () => {
        const tags: HtmlTagDescriptor[] = [
          { tag: 'title', children: esc(title), injectTo: 'head' },
          meta('name', 'description', description.en),
          meta('property', 'og:type', 'website'),
          meta('property', 'og:site_name', 'SA:COOP'),
          meta('property', 'og:title', title),
          meta('property', 'og:description', description.en),
          meta('property', 'og:image', base + ogImage),
          meta('property', 'og:image:width', '1200'),
          meta('property', 'og:image:height', '630'),
          meta('property', 'og:locale', 'en_US'),
          meta('property', 'og:locale:alternate', 'ru_RU'),
          meta('name', 'twitter:card', 'summary_large_image'),
          meta('name', 'twitter:title', title),
          meta('name', 'twitter:description', description.en),
          meta('name', 'twitter:image', base + ogImage),
          { tag: 'noscript', children: noscript, injectTo: 'body-prepend' },
        ];
        if (base) {
          tags.push({ tag: 'link', attrs: { rel: 'canonical', href: esc(base) }, injectTo: 'head' });
          tags.push(meta('property', 'og:url', base));
        }
        return tags;
      },
    },
  };
}

function classicScript(): Plugin {
  return {
    name: 'classic-script',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler: (html) => {
        const out = html
          .replace(/<script type="module" crossorigin src="\.\//g, '<script defer src="./')
          .replace(/<link rel="stylesheet" crossorigin href="\.\//g, '<link rel="stylesheet" href="./');
        if (!out.includes('<script defer src="./')) {
          throw new Error('classic-script: Vite изменил тег скрипта, сайт не откроется с диска');
        }
        return out;
      },
    },
  };
}

function contentPolicy(): Plugin {
  const policy = [
    "default-src 'none'",
    "script-src 'self'",
    "style-src 'self'",
    "img-src 'self' data: https://i.ytimg.com",
    "font-src 'self' data:",
    "media-src 'self' blob:",
    "connect-src 'self' https://api.github.com",
    'frame-src https://www.youtube-nocookie.com',
    "base-uri 'none'",
    "form-action 'none'",
  ].join('; ');
  return {
    name: 'content-policy',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler: (html) => {
        const charset = '<meta charset="UTF-8" />';
        if (!html.includes(charset)) throw new Error('content-policy: в index.html нет <meta charset="UTF-8" />');
        return html.replace(charset, `${charset}<meta http-equiv="Content-Security-Policy" content="${esc(policy)}" />`);
      },
    },
  };
}

function screenPages(): Plugin {
  return {
    name: 'screen-pages',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const page = bundle['index.html'];
      if (page?.type !== 'asset') throw new Error('screen-pages: в сборке нет index.html');
      for (const id of [...site.menu.map((item) => item.id), 'join']) {
        this.emitFile({ type: 'asset', fileName: `${id}.html`, source: page.source });
      }
      if (!isSet(site.siteUrl)) return;
      const root = esc(new URL(site.siteUrl).pathname);
      this.emitFile({
        type: 'asset',
        fileName: '404.html',
        source:
          `<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="color-scheme" content="dark">` +
          `<meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=${root}">` +
          `<title>SA:COOP</title></head><body><a href="${root}">SA:COOP</a></body></html>`,
      });
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), siteMeta(), classicScript(), contentPolicy(), screenPages()],
  resolve: { alias: { '@': '/src' } },
  build: {
    modulePreload: false,
    cssCodeSplit: false,
    rolldownOptions: { output: { format: 'iife', codeSplitting: false } },
  },
});
