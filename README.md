# Coherence Power

Pre-launch site for Coherence Power: a landing page whose action is "Apply for early access", a how-it-works page (`how.html`) and a team page (`team.html`). All three share `page.css` and a Menu button in the top right.

- The live site is the files at the repo root: `index.html`, `how.html`, `team.html`, `page.css`, `tokens.css`, `base.css`, `fonts.css`, `model.js`, `fonts/`, `vendor/`, `404.html`, `assets/`, `CNAME`. Only these are published. `_config.yml` keeps `archive/`, `docs/` and this README out of a branch-based Pages build, and `.github/workflows/pages.yml` uploads only these files.
- `archive/` holds earlier versions and is **not** deployed. `archive/landing-2026-11/` is the previous "Book a demo" page; the rest is the older multi-page site. To bring a page back, copy it to the repo root.
- `docs/` holds the earlier design system and content notes.

## The page

- `index.html` is generated from a template with the sample-site chart drawn in at build time, so the hero reads with JavaScript off. It holds the page's script.
- `model.js` is the sample site (process load, on-site generation, storage) behind the chart and the flexible-capacity slider. The MW readout is a placeholder scale from 5 MW to 0.5 MW until a real site model replaces it.
- The hero background is Vanta.js NET (v0.5.24) on three.js (r134), both MIT and self-hosted in `vendor/` with their licence files. The dots are the site's assets and the links between them are coordination: the link reach grows with the flexible-capacity slider. Visitors who turn off motion, or whose browser has no WebGL, see the still gradient.
- Headings and big numbers use Bricolage Grotesque; body text, buttons and the header name use Nunito Sans, the logo's typeface. Both are free under the SIL Open Font License (licences in `fonts/`), self-hosted as one variable file each. The logo files have the wordmark as outlines, so they need no font.
- Team photos go in `assets/team/` as `akshay-rao.jpg` and `meagan-mauter.jpg` (square, at least 160 x 160 px). Until a file is there, that person's initials show instead.

## Apply for early access

Book a demo is a plain email link to demo@coherencepower.com. The site collects no personal information: no forms, cookies, analytics or browser storage, and fonts and scripts are self-hosted.

## Preview locally

```sh
python3 -m http.server 8000
```
