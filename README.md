# Kopila Devkota: portfolio

Personal portfolio of Kopila Devkota, AI/ML engineer in Kathmandu.

Built with React, TypeScript and Vite, pre-rendered to static HTML at build time, and hosted on Cloudflare Pages (free plan). There is no back end and there are no paid services.

- **Live site:** https://kopiladevkota.pages.dev (set in `src/site.config.ts`)
- **Design notes:** [DESIGN.md](DESIGN.md)

---

## Run it locally

You need Node.js 20 or newer.

```bash
npm install        # once
npm run dev        # live-reloading preview at http://localhost:5173
npm run build      # production build into dist/ (type-checks first)
npm run preview    # serve the production build at http://localhost:4173
```

`npm run build` fails loudly if a content file has a typo in a field name, so run it before you push.

---

## How the project is organised

```
src/
  site.config.ts        ← section order, visibility, titles, site URL (start here)
  content/              ← all text and data, one file per section
    profile.ts          ← name, standfirst, photo, About text, social links, Figure 1 stages
    projects.ts         ← featured projects + the "Also built" table
    experience.ts       ← roles (newest first) + other internships
    education.ts
    skills.ts
    certifications.ts
    highlights.ts
    writing.ts          ← curated Medium articles
    interests.ts        ← research interests
    types.ts            ← the shape each content file must follow
  sections/             ← one component per section, plus registry.tsx
  components/           ← shared pieces: header, hero, figures, timeline
  styles/tokens.css     ← colours, fonts, type scale, spacing
public/
  images/               ← portrait and project screenshots
  og-image.jpg          ← preview image for LinkedIn/WhatsApp/X shares
scripts/prerender.mjs   ← turns the app into static HTML, writes sitemap.xml and robots.txt
```

Content is separate from layout: you edit the files in `src/content/` and never need to touch a component to change what the site says.

---

## Updating the site

### Reorder, hide or rename sections

Open `src/site.config.ts`. The `sections` list is the page, top to bottom.

- **Move a section:** cut its `{ ... }` block and paste it where you want it.
- **Hide a section:** set `enabled: false`. Its content file is kept for later.
- **Rename:** change `title` (the heading) or `navLabel` (the menu). Remove `navLabel` to keep a section out of the menu.

### Add a project

1. Open `src/content/projects.ts`.
2. Copy an existing project object and paste it where it should appear in the list.
3. Change every field. `id` must be unique, lowercase, no spaces (it becomes the link `#work-<id>`).
4. Figures are optional:
   - **Screenshot:** save it as three WebP files in `public/images/projects/`, named `name-640.webp`, `name-1000.webp` and `name-1400.webp` (the number is the width in pixels; [Squoosh](https://squoosh.app) does this for free). Then add
     `{ kind: 'image', src: '/images/projects/name', width: <original width>, height: <original height>, alt: '...', caption: '...' }`.
   - **Diagram:** list the steps and the site draws it:
     `{ kind: 'diagram', steps: [{ label: 'Input', detail: 'CSV' }, { branch: [{ label: 'A' }, { label: 'B' }], note: 'optional' }, { label: 'Output' }], caption: '...' }`.
5. Optional fields: `role`, `demo` (live link), `writeup`, `outcome` (only measured results), `applications`.

Smaller projects go in `moreProjects` at the bottom of the same file.

### Remove a project, certificate, article or role

Delete its `{ ... }` block (including the trailing comma) from the content file.

### Add experience

In `src/content/experience.ts`, copy an entry in `experience` and edit it (newest first). When you have role titles and dates for Advanced Autonomics or Quasar Technology, move them from `otherInternships` into `experience` as full entries.

### Add a certification

In `src/content/certifications.ts` add `{ title, issuer, date, credential }`. `credential` is the public verification URL; leave it out if there isn't one.

### Change your photo

Replace `public/images/kopila-devkota.webp` and `.jpg` (portrait, 4:5, at least 368 × 460) and update `width`/`height` in `profile.ts` if the size changes.

### Show your phone number

Set `showPhone: true` in `src/site.config.ts`. It is off by default because the page is public.

### Change colours or fonts

Edit `src/styles/tokens.css`. Every colour, font and size on the site comes from there.

### Use a custom domain

1. Add the domain in Cloudflare Pages (project, then Custom domains).
2. Change `url` in `src/site.config.ts` to the new address so canonical links, the sitemap and share previews use it.

---

## Deploying on Cloudflare Pages (free)

Every push to `main` rebuilds and publishes the site automatically once this is set up.

1. Sign in at https://dash.cloudflare.com (a free account is enough).
2. Go to **Workers & Pages**, choose **Create**, then the **Pages** tab, then **Connect to Git**.
3. Authorise GitHub and select the `kopiladevkota/kportfolio` repository.
4. Build settings:
   - Framework preset: **None** (or Vite)
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Node version comes from `.node-version` (22).
5. Name the project `kopiladevkota` to get https://kopiladevkota.pages.dev. If you choose another name, update `url` in `src/site.config.ts` to match.
6. **Save and Deploy.** The first build takes about a minute.

`public/_headers` sets caching and basic security headers. No redirects are needed, because the site is a single page.

---

## Quality checks used

- Accessibility: axe-core (WCAG 2.1 AA rules) at desktop and mobile widths, with no violations.
- Lighthouse: desktop 100 for performance, accessibility, best practices and SEO; mobile 87 for performance (simulated slow 4G) and 100 for the rest.
- No console errors or hydration warnings; no horizontal overflow at 390, 900 or 1440 px.
- Every internal anchor and local asset is checked at build time by the pre-render step.
