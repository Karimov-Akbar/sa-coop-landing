<p align="center">
  <img src="public/assets/img/logo.webp" alt="SA:COOP" width="440">
</p>

<p align="center"><b>English</b> · <a href="README.ru.md">Русский</a></p>

This is the website of [SA:COOP](https://github.com/Karimov-Akbar/sa-coop), the mod that lets two, three or four
players go through the GTA San Andreas story together over the network, on PCs and on
[Android phones](https://github.com/Karimov-Akbar/sa-coop-android). The site is one page made to look, sound and
work like the menu of the game itself. It opens with a loading screen, then comes the main menu, and every menu item
opens its own screen.

**The site:** https://karimov-akbar.github.io/sa-coop-landing/

![The main menu of the site](docs/images/en/main.webp)

## What is on the site

### Loading screen

The site starts the way the game does: a loading picture from San Andreas, the loading bar and a tip about the mod.
The picture and the tip change on every visit. Any key, a click or a tap goes on to the main menu, even while the
bar is still running.

![Loading screen](docs/images/en/loading.webp)

### Main menu

Nine items, as in the menu of the game: Start game, Briefing, Stats, Gallery, Installation, Questions, Community,
Updates and Options. The selected item is lit and marked with the game's cross, and every move plays the game's menu
sound. Under the items there is a Russian and English switch. A hint in the bottom right corner tells which keys
do what, as the game does.

### Start game

The download screen. Two buttons give the mod for PC and for Android, each with the version and the size of the
latest release. The PC button gives the launcher, and a small link under it gives the archive for manual installation. The Android
button gives the small APK, whose launcher downloads the game, and the link under it the archive with the whole game.
The visitor's own system comes first: a visitor on an Android phone lands on the Android button.
Below are the date, the file name and its SHA-256, what you need to play, a reminder that all players need the same
version, a mirror on LibertyCity and the list of all versions on GitHub. When a download starts, the game's "Mission
passed!" banner shows up with its tune.

<p>
  <img src="docs/images/en/download.webp" width="49%" alt="Start game screen">
  <img src="docs/images/en/passed.webp" width="49%" alt="Mission passed banner after a download">
</p>

### Briefing and Stats

Briefing explains the mod in a few paragraphs and lists the key facts: players, game versions for PC and phones,
network, languages, license. Stats is a page of twelve cards about what the mod does: the story together,
cutscenes, the shared world, cars, your own progress, friendly fire, animations, skins, side jobs, contests, chat and
voice, phones and PCs. Each card ends with a figure or a short fact, like the stats page of the game.

<p>
  <img src="docs/images/en/briefing.webp" width="49%" alt="Briefing screen">
  <img src="docs/images/en/stats.webp" width="49%" alt="Stats screen">
</p>

### Gallery

Thirty-five short clips and pictures from PC and Android games: missions, cutscenes with the partner, races,
contests, skins, animations, phones and PCs in the same game. "Show" switches between all of them, PC only and
Android only. Twelve are shown at a time, "Show more" adds the next ones. A clip plays only while it is on the
screen. A click opens it large, the arrows go to the previous and the next one, Esc closes it. A YouTube video
about the mod goes first once its link is filled in.

<p>
  <img src="docs/images/en/gallery.webp" width="49%" alt="Gallery screen">
  <img src="docs/images/en/lightbox.webp" width="49%" alt="A clip opened large">
</p>

### Installation and Questions

Installation gives the steps for PC and for a phone. The left and right arrows switch the platform, and the
visitor's own one is open first. Questions is split the same way: fifteen for PC (which game version you need,
whether you need Hamachi, what to do when a friend cannot connect or the host's world does not load, why the friend
cannot be heard) and seventeen for a phone (which phone you need, what to do when unpacking stops or the APK does not
install, playing without internet over a hotspot, why the game drops you, cheats, SkyGFX, which logs to send). A
question opens with Enter or a click.

<p>
  <img src="docs/images/en/install.webp" width="49%" alt="Installation screen">
  <img src="docs/images/en/faq.webp" width="49%" alt="Questions screen: the PC questions with one answer open">
</p>

### Community and Updates

Community gathers the links: news and the group on Telegram, both GitHub repositories, both LibertyCity pages,
YouTube, Discord, and the ways to support the project. Each link carries its service's icon. Updates is the history
of versions of the PC mod and of the Android port, one at a time: the Platform item switches them, and a phone with
Android opens on Android. The newest version is open, the older ones are folded. The versions, dates and texts come
from the releases on GitHub.

<p>
  <img src="docs/images/en/community.webp" width="49%" alt="Community screen">
  <img src="docs/images/en/changelog.webp" width="49%" alt="Updates screen">
</p>

### Options

Menu sounds on or off, their volume and the language. The browser remembers the choice.

![Options screen](docs/images/en/settings.webp)

At the bottom of the page there is a footer: the fan project notice, the license, where the pictures come from,
thanks to the testers and the version of the site.

### On a phone

The same menu fits a phone screen. Items are touched instead of pointed at, and long screens scroll. The gallery
turns into one column with every clip in its own proportions. An open clip gets arrows instead of the words Previous
and Next when they do not fit.

![The site on a phone: main menu, Start game, Stats, Gallery](docs/images/en/phone.webp)

### Invite link

The host, on a phone or on a PC, shares a game as a link from the SA:COOP window:
`https://karimov-akbar.github.io/sa-coop-landing/join#g=<game>&k=<key>`. The link holds no code, address or
password: `g` is the game's id in the lobby (16 hex characters) and `k` is the host's public key (64 hex
characters). On Android the page at `/join` has an Open in SA:COOP button that hands both to the game through
`intent://join?g=...&k=...#Intent;scheme=sacoop;package=com.rockstargames.gtasa;end`. The game sends the host a
request, the host accepts it in the game, and the code reaches the friend encrypted, as in the open-games list. The
jump happens only on a tap: the built-in browsers of Telegram and Discord block it without one.

On Windows the same button leads to `sacoop://join?g=...&k=...`. The SA-COOP.exe launcher registers the `sacoop:` scheme
when it starts, so on a PC where it has never run nothing opens. For that case the page has a Copy link button: the
launcher and the F9 window take the link in the field for the code. Either way SA:COOP 0.3.6 or newer is needed, and
the page says so. On other systems it says that the link opens on a Windows PC or an Android phone.

Letter case does not matter. Another length, another character, a missing, empty or extra field shows "The link is
damaged", and an old link with `c=` shows "This link is out of date". `scripts/invite-check.ts` checks the reading and
the links of both buttons on every `npm run check`.

## How it behaves

- **Keys as in the game.** The up and down arrows pick an item, Enter opens it, Esc or Backspace goes back. In rows
  with a value (language, volume, the gallery filter, the platform) the left and right arrows change it. The mouse
  picks an item by pointing at it, a finger by touching it.
- **Sounds of the game.** The menu sounds are the game's own. Browsers do not let a page make sound before the first
  key press or tap, so the sounds start from there. Options turns them off.
- **Two languages.** English by default, Russian from the switch in the main menu or from Options. Link previews
  show the English description.
- **Its own address for every screen.** `/briefing`, `/stats`, `/gallery` and so on. A screen can be shared as a
  link, and the browser's back and forward buttons move between screens. An address the site does not know, even a
  broken one, opens the main menu.
- **Always the latest version.** When the page opens, it asks GitHub for the latest release of both versions and
  shows their version, size, date, file and its SHA-256, and the buttons download exactly that file. A new release
  shows up on the site by itself.
- **Gentle on the eyes.** With reduced motion turned on in the system the page keeps still: clips show a picture
  until they are opened. With the system's higher contrast the menu items get brighter. Screen readers get a
  description of every gallery item.
- **Works without JavaScript too,** at least for downloading: the download links for both versions are on the page
  even then.
- **Link previews.** A link to the site in Telegram, Discord and other apps shows the picture, the title and the
  description.

## For developers

### Running

```
npm install
npm run dev        # http://localhost:5173
npm run build      # checks and the build into dist
npm run preview    # the built site
```

`npm run build` runs `npm run check` first: TypeScript and `scripts/fsd-check.ts`. The code follows Feature-Sliced
Design. A layer only uses the layers below it, and a slice is taken from outside only through its `index.ts`.

React, Vite and TypeScript. The code has no comments: the explanations live in this file.

### Screen addresses

Every screen has a path: `/briefing`, `/stats` and so on. Next to `index.html` the build puts a copy of the page for
every screen (`briefing.html`, `stats.html` and the others) and `join.html` for the invite link. GitHub Pages serves that copy at the address without
`.html`, so a direct link and a reload work. Other hosting needs the same rule, for nginx
`try_files $uri $uri.html /index.html;`. For an address the site does not have, GitHub Pages serves `404.html`, which
goes straight to the main menu.

The built `dist/index.html` also opens straight from the disk: the paths are relative and the script is a classic
one, not a module. Paths cannot work from the disk, so there the screens use `#briefing`.

### Publishing

The site publishes itself on GitHub Pages. After every push to `main`, `.github/workflows/pages.yml` checks and builds
the site and puts `dist` on https://karimov-akbar.github.io/sa-coop-landing/ (Settings → Pages → Source: GitHub
Actions). The Run workflow button on the Actions tab publishes it by hand. If the site gets another address, put it
into `siteUrl` in `src/shared/config/site.ts`: the build makes the link previews, the canonical address and
`404.html` from it.

### Security

The site is static: no server code, no sign-in, no cookies and no forms. Requests forged from other sites (CSRF)
and requests made through a server (SSRF) have nothing to work with. In the browser the site keeps only the
language, the sound switch and the volume, and checks them when it reads them back.

- **Content Security Policy.** The build puts `<meta http-equiv="Content-Security-Policy">` into every page
  (`contentPolicy` in `vite.config.ts`). Scripts, styles, fonts, pictures and sounds load only from the site
  itself. The only other addresses allowed are `api.github.com` (the latest release), `i.ytimg.com` (the video
  thumbnail) and `www.youtube-nocookie.com` (the player). A script injected into the page would not run. The dev
  server (`npm run dev`) works without the policy, because Vite needs inline scripts and styles there. A new outside
  address (an analytics script, a font from a CDN, another video site) has to be added to the policy, or the
  browser blocks it and writes "Refused to load" in the console.
- **The invite link.** It holds no code, address or password, only the game's id and the host's public key. They
  ride only after `#`, and a browser never sends that part to the server. The page sends them nowhere, keeps them
  nowhere and makes no requests of its own: the latest release is asked for by the main menu, not by this page. Inside
  another site's frame it shows only an Open in a new tab button: on a PC a click on Open in SA:COOP sends the request at
  once, so another page must not be able to slip that button under its own. GitHub Pages sends no header against frames, and
  `frame-ancestors` does not work in a meta tag, so the page checks it itself.
- **Download links.** A link from the GitHub API is used only if it leads to
  `github.com/<owner>/<repository>/releases/download/` of the repository in `releases`. Otherwise the site keeps
  the values from `site.ts`. The SHA-256 on the Start game screen is the `digest` GitHub computed for that file,
  and Questions tells players how to compare it with their download. The release text on Updates is shown as plain
  text, so HTML and links in it do not work.
- **What GitHub Pages cannot do.** Pages sends no headers of your own, so `frame-ancestors` and `X-Frame-Options`
  are not available, and another site can show this one in a frame. Nothing on the site needs protection from
  that: the worst a frame can do is make a visitor download the real file. Pages on github.io always use HTTPS.
  With your own domain, turn on Enforce HTTPS and verify the domain in the account settings, or someone else can
  take over a domain whose DNS record still points to Pages.
- **The account is the key.** Whoever controls the GitHub account changes both the site and the release files, so
  the account needs two-factor sign-in.

### Changing the content

All the text, links, versions, pictures and sounds are in one file: `src/shared/config/site.ts`. Every text is a
pair `{ ru, en }`. A value that starts with `[` counts as not filled in: its link or video is not shown.

Still to fill in:

| Key | What to put there |
|---|---|
| `gallery.youtube.id` | the YouTube video id (the part of the link after `v=`) |
| `community.items` YouTube and Discord | links to the channel and the server |

Config sections and screens:

| Key | Screen |
|---|---|
| `menu` | main menu items, their order and labels |
| `splash` | the loading screen and the tips on it |
| `downloads` | Start game: downloads, requirements, the "Mission passed!" banner |
| `briefing` | Briefing |
| `stats` | Stats: the cards, icons from `public/assets/img/icons` |
| `gallery` | Gallery: clips `<file>.mp4` and pictures `<file>.webp` from `public/assets/img/gallery`, `animated: true` for clips. `caption` is not shown, screen readers read it |
| `install` | Installation: steps for PC and phones |
| `faq`, `changelog` | Questions, Updates |
| `community` | Community: links, `icon` is a file from `src/shared/assets/social` (a silhouette in the item's colour) |
| `settings` | Options: sounds, volume, language |
| `footer` | the footer: the notice, the license, credits, testers (`testers`: a name and a link) |
| `ui` | button labels and the hints in the bottom right corner |
| `sounds` | the menu sound files |

Every screen has its own background `art` (`public/assets/img/bg/back2-8.webp`). `back5` stands at the top in the
middle, `back8` is wide on the right, the others are squares on the right.

### When a new version of the mod comes out

The version, size, date, file name, SHA-256 and download link come from the latest release on GitHub (the repository from
`releases` of each `downloads.items` entry). The file is found by `file`, where the version may be any:
`SA-COOP.exe`, `SA-COOP-Android-Launcher-<version>.apk`. Without a file of that very name, one with another extension is taken. The
second, small link under a button is `manual`: with `file` it is found in the latest release the same way, without it
the `url` stays. The values in `site.ts` are shown until GitHub answers and when
it does not answer (GitHub allows 60 requests an hour from one address: the site makes two when it opens and one
more for each platform shown on Updates). They are worth updating with a release,
but the buttons work without that.

When a platform is first shown on Updates, the screen takes every version from the releases of its repository on
GitHub (the PC mod or the Android port, up to 100, without drafts and pre-releases): the version, the date and the
text. The newest version is first. The first entry is open, the others are folded, and the first `changelog.shown`
are visible. The text is the release's sections with bullet lists. A section whose heading has Russian letters goes
to the Russian site, the others go to the English one. Installation sections are skipped (the site has its own
Installation screen), and so are headings without a list (In English). Write a bullet on one line. Bold (`**...**`)
and code (`` `...` ``) are kept. Nothing has to be written on the site for a new version.

`changelog.items.pc` and `changelog.items.android` in `site.ts` are the spare lists. A `note` is shown under the same
version (the line about Android for PC 0.3.5), and the short items stand in for a release without lists in the site's
language (0.1.0). When GitHub does not answer the list request, the screen shows the spare list with the text of the
latest release from the download request. When GitHub does not answer at all, only the short items are shown. Only
short items get a link to the release on GitHub: under the release text it would lead to the same text.

### Menu items in code

A menu screen is built from `shared/ui/Screen`: a title, a background, the content and Back. A menu item is any
element with the class `mi` (`mi__label` for its label, `mi__value` for the value on the right). Item attributes:
`data-sound` (the sound of pressing: `select` by default, `back`, `none`), `data-help` (the hint at the bottom:
`select`, `back`, `change`), `data-axis="x"` (the left and right arrows move between items too).

Sound, volume and language are kept in `localStorage`: `sacoop.sound`, `sacoop.volume`, `sacoop.lang`.

### Structure

```
src/
  app/        entry, global styles, the page language
  pages/      landing: the loading screen, the current screen, the footer; join: the invite link
  widgets/    menu screens: main-menu, downloads, briefing, stats, gallery, install, faq, community, changelog,
              settings, splash, footer
  features/   download (buttons, the latest release, the banner), lang, sound, lightbox
  entities/   stat, shot, release
  shared/     config (site.ts and types), lib (menu, screen switching, sounds, language), ui (Screen, Dialog,
              hint), assets (fonts, the cross, the cursor, community icons)
```

### Where the pictures, fonts and sounds come from

They were taken from the game by scripts kept outside this repository, in the mod's test folder
(`E:\GTA COOP Tests\scripts\site`). They need Pillow, the fonts also fontTools and Brotli. The arguments are
described at the top of each file.

- `make_site_fonts.py`: the four fonts of the game from the textures of the SanLtd Russian translation (`fonts.txd`,
  `fonts.dat`) into `src/shared/assets/fonts`: the gothic one for titles, the menu font, the subtitle font and
  Pricedown. The game keeps its own signs in a few ASCII places (`@`, `_`, `*` and others), so those characters
  come from the next font in the CSS list;
- `make_site_assets.py`, steps:
  - `site`: the link preview picture, the tab icons, the logos;
  - `game`: the menu backgrounds (`fronten2.txd`), the radar icons (`hud.txd`), the menu cross (`fronten1.txd`)
    and the mouse cursor (`fronten_pc.txd`);
  - `gallery`: the pictures of both mod READMEs and the clips, cut again from the source videos at the same places
    as the README GIFs (the `GALLERY` table in the script): silent MP4, 30 frames a second, 540 lines high (360 for
    the side by side PC and phone ones), and a still from the clip to show before it plays;
  - `sound`: the menu sounds from the game's sound bank into `public/assets/audio`.

## Credits

The backgrounds, the cross, the cursor, the sounds and the radar icons come from GTA San Andreas, the fonts from the
textures of the SanLtd Russian translation. They belong to Rockstar Games and the translation's authors, and the site
is a fan project. The Telegram, GitHub, YouTube, Discord and GitHub Sponsors icons are from Simple Icons (CC0), the
LibertyCity and DonationAlerts icons are cut from their sites' icons. Thanks to the testers of the mod:
[@Thomas_Ackles](https://t.me/Thomas_Ackles), [@C0pusta](https://t.me/C0pusta) and
[@MozzisRus](https://t.me/MozzisRus).
