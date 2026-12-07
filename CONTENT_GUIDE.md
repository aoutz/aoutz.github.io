# Content guide

This guide explains how to update the website without touching any component code.
Everything you will normally edit lives in three places:

| What | Where |
| --- | --- |
| Experiences, projects, activities, competencies | `src/content/` (YAML files) |
| Name, headline, availability, contact, CV, languages, education, homepage figures | `src/data/` |
| Photos and logos | `src/assets/images/` |
| Public PDFs (CV, reports, awards) | `public/documents/` |

You can edit directly on GitHub (open a file → pencil icon → **Commit changes**) or in a local editor.
Each commit to `main` publishes the site automatically within about two minutes.

**Photos, logos and PDFs need no editing at all:** put the file in the right folder with the right name and it appears on the site. See [Drop-in media](#drop-in-media) just below.

---

## Drop-in media

Put a file in one of these folders. The next build places it on the right page, resized and converted to modern formats.

| Put this file… | …and it appears as |
| --- | --- |
| `src/assets/images/projects/<project-id>/cover.jpg` | image of the project in lists and on the homepage |
| `src/assets/images/projects/<project-id>/background.jpg` | large image at the top of the project page |
| `src/assets/images/projects/<project-id>/gallery/*.jpg` | project gallery, in file-name order |
| `src/assets/images/experiences/<experience-id>/cover.jpg` | image at the top of the experience page |
| `src/assets/images/experiences/<experience-id>/gallery/*.jpg` | experience gallery |
| `src/assets/images/companies/<experience-id>.svg` (or `.png`) | organisation logo, e.g. `companies/youloop.svg` |
| `src/assets/images/personal/<activity-id>/*.jpg` | photos of an activity on the About page, e.g. `personal/theatre/` |
| `src/assets/images/profile/portrait.jpg` | portrait on the homepage |
| `public/documents/projects/<project-id>/*.pdf` | public document with preview, open and download buttons |
| `public/documents/experiences/<experience-id>/*.pdf` | same, on an experience page |

The id is the file name of the YAML file without `.yaml`: `electric-vehicle-prototype`, `city-of-lausanne`, `theatre`…

**Name files as you want them described.** The file name becomes the image description (for screen readers) and the PDF title; a leading number only sets the order:
```text
gallery/01-cutting-the-tubes.jpg      → "Cutting the tubes", shown first
gallery/02-welding_the_frame.jpg      → "Welding the frame"
02-final-report.pdf                   → "Final report"
```
PDF names containing `slides`, `presentation` or `poster` are labelled as a presentation; `paper` or `publication` as a publication; `award` or `prize` as an award; anything else as a project report.

Formats: `.jpg`, `.png`, `.webp`, `.avif`, `.gif`, `.svg`. Convert iPhone `.heic` photos to JPEG first. After adding photos, run `npm run media:strip` to remove camera and GPS data (the build refuses photos that still have it).

**Need more control** (a French description, a caption, a credit, a crop position)? Write the item in the YAML file as shown in §4–§7. Anything written in YAML takes precedence; dropped files that the YAML does not mention are added after it.

---

## Before you start: four rules

1. **Both languages sit side by side.** Text fields look like this:
   ```yaml
   title: { en: Electric Vehicle Prototype, fr: Prototype de véhicule électrique }
   ```
   or, for longer text:
   ```yaml
   summary:
     en: One sentence in English.
     fr: Une phrase en français.
   ```
   A plain value (`title: PAIRES`) is used for both languages. If `fr` is missing, the English text is shown.

2. **Quote text that contains a comma or a colon inside `{ … }`.**
   ```yaml
   label: { en: "Position, RFID and weighing", fr: "Position, RFID et pesage" }   # correct
   label: { en: Position, RFID and weighing, fr: … }                               # breaks
   ```
   Long text on its own lines (after `en:`) does not need quotes. For several paragraphs, use `>-` and leave an empty line between paragraphs:
   ```yaml
   body:
     en: >-
       First paragraph.

       Second paragraph.
   ```

3. **Indentation matters in YAML.** Use two spaces, never tabs.

4. **The build checks your work.** If you mistype an image path, forget a required field or reference a project that does not exist, the build stops with a message that names the file and the field. On GitHub, open the **Actions** tab, click the failed run and read the red lines.

---

## 1. Add a new project

1. Create `src/content/projects/<project-id>.yaml`. The file name becomes the URL: `my-new-project.yaml` → `/projects/my-new-project/`. Use lowercase letters, numbers and hyphens.
2. Paste the template below and fill it in.
3. Optional: add photos (see §5 and §6) and documents (see §7).

```yaml
# Project — <name>
order: 12                      # position within its category
title: { en: Project title, fr: Titre du projet }
category: ai-data              # ai-data | software-systems | product-business | personal-engineering
secondaryCategories: []        # e.g. [software-systems] to also appear under that filter
when: '2027'                   # or { en: 6 months, fr: 6 mois }
year: 2027                     # optional, used for search engines
status: completed              # completed | ongoing | paused
context: { en: "Team project, EPFL", fr: "Projet d’équipe, EPFL" }   # optional
artwork: network               # fallback artwork when there is no photo, see list below
layout: standard               # standard | workshop (blueprint layout used by the vehicle prototype)

opening:                       # optional first-person hook shown under the title
  en: ...
  fr: ...
summary:                       # one sentence, shown in the project list
  en: ...
  fr: ...
achievement:                   # optional, e.g. a grade or a prize
  en: ...
  fr: ...

built:                         # What I built
  en: ...
  fr: ...
why:                           # Why it mattered (optional)
  en: ...
  fr: ...
approach:                      # How I approached it (list, optional)
  - en: ...
    fr: ...
outcome:                       # What I achieved (optional)
  en: ...
  fr: ...
learned:                       # What I learned (optional)
  en: ...
  fr: ...
note:                          # optional caveat, e.g. "not clinically validated"
  en: ...
  fr: ...

metrics:                       # optional key figures
  - value: { en: 92.3%, fr: "92,3 %" }
    label: { en: accuracy, fr: de précision }
    context: { en: On the public test set., fr: Sur le jeu de test public. }

technologies: [Python, PyTorch]
skills: [machine-learning, model-evaluation]       # ids from src/content/competencies.yaml
relatedProjects: [embodied-ai-navigation]          # ids of other projects (file names)

cover: null
background: null
gallery: []
comparisons: []
videos: []
diagrams: []
details: []
documents: []
```

**Artwork names:** `routes`, `growth`, `marketplace`, `outreach`, `trajectory`, `language`, `matrix`, `network`, `storage`, `compiler`, `signal`, `mobile`, `planning`, `adoption`, `blueprint`.

**Workshop layout only:** add `specs:` (same format as `metrics`) and a `timeline:`:
```yaml
timeline:
  - label: { en: Design, fr: Conception }
    detail: { en: ..., fr: ... }
```

**Simple diagrams without an image** (boxes and arrows, drawn by the site):
```yaml
diagrams:
  - kind: flow
    title: { en: How it works, fr: Comment ça marche }
    caption: { en: Simplified view., fr: Vue simplifiée. }
    steps:
      - label: { en: Input, fr: Entrée }
        detail: { en: Short detail, fr: Court détail }
      - label: { en: Output, fr: Sortie }
```
**Diagram from an image:** see §5 for where to put the file, then:
```yaml
diagrams:
  - kind: image
    title: { en: Architecture, fr: Architecture }
    image:
      src: projects/my-new-project/architecture.png
      alt: { en: Describe the diagram, fr: Décrire le schéma }
```

**Expandable technical details:**
```yaml
details:
  - title: { en: Hardware, fr: Matériel }
    items: [Teltonika FMC650, GNSS]
  - title: { en: A note, fr: Une remarque }
    body: { en: Some text., fr: Un texte. }
```

---

## 2. Add a professional experience

Create `src/content/experiences/<id>.yaml`. The URL becomes `/experience/<id>/`.

```yaml
order: 5                       # 1 = first in the list
featured: false                # true = show on the homepage (see §11)
featuredOrder: 99
headline: { en: Short story title., fr: Titre court. }   # used when featured

organisation: Company SA
organisationShort: Company
organisationDetail: { en: What the organisation does, fr: Activité de l’organisation }
role: { en: Job title, fr: Intitulé du poste }
employment: { en: "Part-time, 40%", fr: "Temps partiel, 40 %" }
location: { en: "Lausanne, Switzerland", fr: "Lausanne, Suisse" }
startDate: '2027-02'           # YYYY-MM, in quotes
endDate: null                  # null = "Present", or '2027-08'
website:
  url: https://example.com/
  label: example.com

logo: null                     # see §4
cover: null                    # optional header photograph, same format as a gallery item
artwork: routes

opening: { en: A one-line personal hook., fr: Une accroche personnelle. }
overview:                      # under 60 words
  en: ...
  fr: ...
challenge:                     # "The challenge"
  en: ...
  fr: ...
responsibility:                # "My responsibility"
  en: ...
  fr: ...
actions:                       # "What I did"
  - en: ...
    fr: ...
outcome:                       # "What changed"
  en: ...
  fr: ...

metrics: []
diagrams: []
details: []
technologies: []
skills: []
relatedProjects: []
gallery: []
documents: []
references:
  availableOnRequest: false
```

Optional **growth visual** (only two known values, no invented points in between):
```yaml
growth:
  title: { en: The field team, fr: L’équipe de terrain }
  unit: { en: operators, fr: opérateurs }
  from: { value: 2, label: { en: "At founding, April 2026", fr: "À la fondation, avril 2026" } }
  to: { value: 7, label: { en: About six months later, fr: Six mois plus tard environ } }
```

Keep the overview under 60 words and the main story (challenge to outcome) around 200 words. Put technical lists in `details:`.

---

## 3. Change a job title or employment date

Open the experience file in `src/content/experiences/` and edit:
```yaml
role: { en: New title, fr: Nouvel intitulé }
startDate: '2025-12'
endDate: '2026-11'      # or null for "Present"
```
Also update `src/data/timeline.ts` if the year shown on the About page changes.

---

## 4. Upload a company logo

1. Use the **official** logo only, ideally SVG or a PNG with a transparent background.
2. Upload it to `src/assets/images/companies/`, named after the experience: `src/assets/images/companies/youloop.svg`. That is enough.
3. Only if the file has another name, point to it in the experience file:
   ```yaml
   logo: companies/youloop-logo-2025.svg
   ```
Without a logo, the organisation name is shown with a typographic mark. Never download unofficial logos from search engines.

---

## 5. Add a project background photograph

1. Prepare the photo: JPEG, at least 2000 px wide, and remove its metadata (see §Privacy).
2. Upload it as `src/assets/images/projects/<project-id>/background.jpg` (and/or `cover.jpg`). That is enough.
3. Optional, for a French description, a crop position or a credit, write it in the project file:
   ```yaml
   background:
     src: projects/electric-vehicle-prototype/chassis.jpg
     alt: { en: The welded chassis in the workshop, fr: Le châssis soudé dans l’atelier }
     position: 50% 40%          # optional: which part stays visible when cropped
     credit: Photographer name  # optional
   ```
`background` is the large header image. `cover` is the smaller image used in lists and on the homepage. If only one is set, it is used for both places where it fits.

Paths are always written **relative to `src/assets/images/`**, without a leading slash.

---

## 6. Add photographs to a gallery

Simplest: drop the photos into `src/assets/images/projects/<project-id>/gallery/` (or `experiences/<id>/gallery/`, or `personal/<activity-id>/`), named as described in [Drop-in media](#drop-in-media).

With captions and French descriptions:
```yaml
gallery:
  - src: projects/electric-vehicle-prototype/gallery/01-welding.jpg
    alt: { en: Welding a joint of the frame, fr: Soudure d’un nœud du châssis }
    caption: { en: Week 3 in the workshop, fr: Troisième semaine à l’atelier }
    credit: Name                 # optional
  - src: projects/electric-vehicle-prototype/gallery/02-frame.jpg
    alt: { en: The finished frame, fr: Le châssis terminé }
```
The first image is shown large. Clicking an image opens a high-resolution version.

**Before/after comparison:**
```yaml
comparisons:
  - before: { src: projects/x/before.jpg, alt: { en: Before, fr: Avant } }
    after: { src: projects/x/after.jpg, alt: { en: After, fr: Après } }
    caption: { en: What changed, fr: Ce qui a changé }
```

**Videos:**
```yaml
videos:
  - title: { en: App demonstration, fr: Démonstration de l’application }
    provider: youtube            # youtube | vimeo | file | link
    url: https://www.youtube.com/watch?v=VIDEO_ID
    poster: projects/x/poster.jpg   # optional
```
YouTube and Vimeo only load after the visitor clicks Play. For `provider: file`, put the MP4 in `public/media/` and write `url: /media/demo.mp4`.

---

## 7. Add a public PDF

1. Make sure the document is approved for publication and redacted (see §Privacy).
2. Upload it to `public/documents/projects/<project-id>/` (or `public/documents/experiences/<experience-id>/`). It is listed automatically, titled after its file name.
3. Optional, for a French title, a note or a precise type, describe it in the project or experience file:
   ```yaml
   documents:
     - title: { en: Final report, fr: Rapport final }
       type: project-report
       file: /documents/projects/embodied-ai-navigation/report.pdf
       note: { en: 24 pages, fr: 24 pages }    # optional
   ```
Visitors can preview the PDF on the page, open it or download it. Paths in `public/` **start with a slash**.

**Evidence types:** `employment-certificate`, `professional-reference`, `official-website`, `project-report`, `academic-publication`, `diploma`, `award`, `presentation`, `demo-video`, `source-code`, `project-website`, `external-link`.

---

## 8. Mark a certificate as available on request

No file is uploaded. Visitors see "Available on request" and a **Request** link. It opens a short form (name, professional email, organisation, role, purpose); you are notified and send the document yourself. See §19 to choose how you are notified.
```yaml
documents:
  - title: { en: Employment certificate, fr: Certificat de travail }
    type: employment-certificate
    visibility: on-request
```
For a professional reference on an experience:
```yaml
references:
  availableOnRequest: true
```
The build refuses an on-request document that also has a `file:`, because anything in `public/` can be downloaded.

---

## 9. Add an official website or GitHub link

Official website of an experience (shown in the header and in the evidence list):
```yaml
website:
  url: https://youloop.ch/
  label: youloop.ch
```
Any other link, on a project or experience:
```yaml
documents:
  - title: Source code
    type: source-code
    url: https://github.com/aoutz/repository
  - title: { en: Competition results, fr: Résultats du concours }
    type: award
    url: https://example.org/results
```
Only link repositories you are allowed to publish. Academic assignment solutions often are not.

---

## 10. Replace your French or English CV

Upload the PDF with exactly this name, replacing the old file:
```text
public/documents/cv/Zyad_Aoutir_CV_EN.pdf
public/documents/cv/Zyad_Aoutir_CV_FR.pdf
```
The "Download CV" buttons appear automatically when a file exists, and disappear when it does not. A visitor reading in French gets the French CV first and falls back to the English one. Before uploading, check that the PDF only contains contact details you want public (see §Privacy).

---

## 11. Feature a project on the homepage

In the project (or experience) file:
```yaml
featured: true
featuredOrder: 2          # 1 = first
headline:
  en: A short story title.
  fr: Un titre court.
```
The homepage uses four compositions in turn (large image, offset, banner, compact). Four featured items give the intended layout. To remove an item, set `featured: false`.

The four **Selected impact** figures are edited separately in `src/data/impact.ts`. Each figure must keep its context sentence.

---

## 12. Add a new competency

Add an entry to `src/content/competencies.yaml`:
```yaml
- id: cloud-infrastructure
  domain: engineering           # engineering | security | ai | data | human
  label: { en: Cloud infrastructure, fr: Infrastructure cloud }
  description:
    en: One short sentence explaining it.
    fr: Une courte phrase d’explication.
  mode: practice                # practice | familiar
```
Use `mode: familiar` for concepts you understand but have not applied in a real project or in production (as with retrieval and embeddings today).

The five categories (their names and the sentence shown when a visitor opens one) are in `src/data/skills.ts` → `domains`. On the homepage every category is closed until clicked; on project and experience pages, the competencies are grouped by the same categories.

---

## 13. Link a competency to a project

Add the competency id to the `skills:` list of the project, experience or activity:
```yaml
skills: [cloud-infrastructure, networking]
```
That is all: the "How I work" map counts it and lists the project as evidence. Competencies without evidence show "No public case study on this site yet". Adding evidence is the best way to fill them in.

Links to a competency from elsewhere: `/?skill=cloud-infrastructure#how-i-work` (opens its category and selects it).

---

## 14. Edit English and French content

- Content (experiences, projects, activities, competencies): edit the `en:` and `fr:` values in the same YAML file.
- Profile, availability, education, impact figures, timeline: `src/data/*.ts`. Edit the text between quotes only.
- Interface words (menu, buttons, section titles, page descriptions for search engines): `src/i18n/ui.ts`, in the `en` and `fr` blocks.

Write in the first person. Keep paragraphs short, avoid adjectives that are not backed by a fact, and never present a team or company result as your own.

---

## 15. Change your internship availability

In `src/data/profile.ts`:
```ts
availability: {
  enabled: true,      // false hides it everywhere
  en: 'Seeking a six-month Master’s internship from February–March 2027.',
  fr: 'À la recherche d’un stage de master de six mois dès février–mars 2027.',
},
```
To publish a phone number: set `phone: { enabled: true, number: '+41 …' }`. It is off by default.
To add a portrait to the homepage: upload it as `src/assets/images/profile/portrait.jpg`. To use another file name or description, set
```ts
photo: { src: 'profile/me-2027.jpg', alt: { en: 'Portrait of Zyad Aoutir', fr: 'Portrait de Zyad Aoutir' } },
```

---

## 16. Preview the website locally

Once:
```bash
npm install
```
Then, each time:
```bash
npm run dev
```
Open http://localhost:4321 (French: http://localhost:4321/fr/). Pages reload as you save.
Before committing, run everything the deployment will run:
```bash
npm test
```

---

## 17. Deploy an update

Commit to the `main` branch, on GitHub or with:
```bash
git add .
git commit -m "Add vehicle prototype photos"
git push
```
GitHub Actions checks, builds and publishes the site. Follow the progress in the **Actions** tab. If a run fails, nothing changes on the live site until you fix the reported problem.

To try changes without publishing, push to another branch or open a pull request: the **Checks** workflow runs the same tests without deploying.

---

## 18. Allow or block search engines

In `src/data/profile.ts`:
```ts
indexing: false,
```
- `false` (current setting): every page tells search engines not to index it or follow its links, and `robots.txt` lists no sitemap. The site does not appear in Google, Bing or image search; people with the link can still open it.
- `true`: pages may appear in search results and the sitemap is announced.

Either way, `robots.txt` asks crawlers to stay away from `/documents/` (PDFs) and from all photos, and Google Images is blocked completely. The social sharing image (`public/og/`) stays readable so links still show a preview on LinkedIn.

`robots.txt` and "noindex" are requests that reputable search engines respect. They are **not** protection: every file in the repository can still be opened by anyone who has its address.

Pages already indexed disappear from Google after its next visit. To speed this up, use *Removals* in Google Search Console.

---

## 19. Receive document requests

The **Request** links (§8) open a form. How it reaches you is set in `src/data/profile.ts`:

```ts
requests: {
  provider: 'mailto',     // 'mailto' | 'web3forms' | 'formspree'
  web3formsKey: '',
  formspreeId: '',
},
```

| Provider | How it works | Setup |
| --- | --- | --- |
| `mailto` (current) | The visitor's email app opens with a prefilled message to you. You are notified when they press Send. | None |
| `web3forms` | The request is sent directly from the page; you receive an email with the name, email, organisation, role, purpose and the item requested. | Go to https://web3forms.com, enter the address that should receive requests, copy the access key from the confirmation email into `web3formsKey`, and set `provider: 'web3forms'`. Free; the key is meant to be public. |
| `formspree` | Same as web3forms, through Formspree. | Create a form at https://formspree.io, copy its id (the part after `/f/`) into `formspreeId`, and set `provider: 'formspree'`. |

If a service is chosen but its key is empty, the form falls back to `mailto`. Without JavaScript the Request link is a plain email link. Reply to the requester yourself, attaching the document; nothing is stored on the website.

---

## Privacy

GitHub Pages and this repository are **public**. Anything committed can be downloaded by anyone, even if no page links to it, and stays in the git history after deletion.

- Never commit employment certificates, transcripts, contracts, payslips, references or identity documents unless you have decided to publish a redacted version.
- Keep confidential files outside the repository. The `private/` folder is ignored by git for convenience, but storing nothing sensitive in the project folder is safer.
- Before publishing a document, remove signatures, personal addresses, third-party contact details and confidential business information.
- "Available on request" needs no file: use it instead of uploading.
- An unlisted URL or hidden page is **not** secure storage, and neither is `robots.txt` (§18).
- Do not publish academic assignment solutions without permission.
- Photos often contain GPS coordinates and camera data. Run `npm run media:strip` before committing new images. `npm run check:media` (also run on every deployment) fails if an image still contains metadata, or if a file in `public/documents/` has a name that suggests a private document (certificate, transcript, contract…). If such a document has been redacted and approved, rename it with `.public.pdf` to confirm.
- For the City of Lausanne and other employers: never publish network addresses, credentials, server configurations, vehicle identifiers, supplier disputes or internal records.
