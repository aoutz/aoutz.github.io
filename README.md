# aoutz.github.io
Personal portfolio — Software Engineering, AI &amp; Digital Transformation

Live site: **https://aoutz.github.io/** (English) · **https://aoutz.github.io/fr/** (French)

A static, bilingual portfolio built with [Astro](https://astro.build) and TypeScript, deployed to GitHub Pages by GitHub Actions. No backend, database, tracking or cookies.

> **Editing content?** Read [CONTENT_GUIDE.md](CONTENT_GUIDE.md). Adding a project, a photo or a PDF never requires touching component code; photos, logos and PDFs can simply be dropped into named folders.

## Quick start

```bash
npm install        # once
npm run dev        # http://localhost:4321 — live preview while editing
npm test           # type check + build + link check + media privacy check
```

Requires Node.js 22.12 or later.

| Command | What it does |
| --- | --- |
| `npm run dev` | Local preview with live reload |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run check` | TypeScript and Astro type checking |
| `npm run check:links` | Verify every internal link, image and anchor in `dist/` |
| `npm run check:media` | Fail if an image still has EXIF/GPS metadata or a document looks private |
| `npm run media:strip` | Remove EXIF/GPS metadata from images in place |
| `npm test` | All of the above, in order |

## How it is organised

```text
src/
├── content/                 ← all page content (YAML, English + French side by side)
│   ├── experiences/         one file per professional experience
│   ├── projects/            one file per project
│   ├── activities/          theatre, associations (About page)
│   └── competencies.yaml    the "How I work" map
├── content.config.ts        schema: validates every content file at build time
├── data/                    central settings
│   ├── profile.ts           name, headline, availability, contact, CV files, languages,
│   │                        search-engine switch, document-request form
│   ├── education.ts         education timeline and grades
│   ├── impact.ts            the four "Selected impact" figures on the homepage
│   ├── timeline.ts          personal timeline (About page)
│   ├── skills.ts            competency categories and project categories
│   └── navigation.ts        main menu
├── assets/images/           photos and logos, picked up by folder name (see its README)
├── i18n/                    interface strings (EN/FR) and language helpers
├── components/              reusable UI components
├── views/                   page templates shared by both languages
├── pages/                   routes: /…  and  /fr/…, sitemap.xml, robots.txt
├── layouts/                 HTML shell, SEO metadata
└── styles/global.css        design tokens, typography, shared styles
public/
├── documents/               public PDFs (CV, reports, awards)
├── og/default.png           social sharing image
└── favicon.svg, favicon.ico, apple-touch-icon.png
scripts/                     link checker, media privacy check, metadata stripper
.github/workflows/           deploy.yml (main → Pages) and checks.yml (PRs and branches)
```

### Design decisions

- **Content and code are separate.** Pages read typed collections; a typo in a content file, a missing image or a missing PDF stops the build with a message that names the file.
- **Images live in `src/assets/images/`, not `public/`**, so Astro can generate responsive AVIF/WebP versions. PDFs live in `public/documents/` because they are served as they are.
- **One file per item, both languages inside it.** French falls back to English when a translation is missing.
- **Evidence is derived, not claimed.** The "How I work" map lists, for each competency, the experiences, projects and activities whose `skills:` list mentions it.
- **Convention over configuration for media.** `src/lib/dropins.ts` adds covers, galleries, logos, the portrait and PDFs found in conventional folders; YAML entries take precedence.
- **Not indexed by default.** `profile.indexing: false` adds `noindex` to every page; `robots.txt` (generated) always keeps documents and photos out of search engines.
- **Documents on request.** Certificates and references are never uploaded. A request form notifies the owner (by `mailto:`, or Web3Forms/Formspree when a key is configured).
- **No third-party requests by default.** Fonts are self-hosted (SIL Open Font License); YouTube/Vimeo embeds load only after a click; the request form contacts a form service only when one is configured and the visitor submits it.

### Fonts

[Newsreader](https://github.com/productiontype/Newsreader) and [IBM Plex Sans](https://github.com/IBM/plex), both under the SIL Open Font License, bundled through Fontsource.

## Deployment

Every push to `main` builds the site and publishes it to GitHub Pages (`.github/workflows/deploy.yml`). Pull requests and other branches run the same checks without publishing (`checks.yml`).

One-time setting: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
