# Kopila Devkota: portfolio

Personal portfolio of Kopila Devkota: data scientist, data analyst, statistical programmer and AI/ML engineer in Kathmandu.

Built with React, TypeScript and Vite, pre-rendered to static HTML at build time and hosted on Cloudflare Workers (free plan) as static files. One small Worker script reads the Medium feed; there are no paid services.

- **Live site:** https://portfolio.kopiladevkota.workers.dev (set in `src/site.config.ts`)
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

The blog's live feed (`/api/medium`) only runs on Cloudflare. Locally the blog shows the articles listed in `src/content/writing.ts`.

---

## How the project is organised

```
src/
  site.config.ts        ← section order, visibility, titles, site URL (start here)
  content/              ← all text, one file per section
    profile.ts          ← name, roles, standfirst, photo, About text, stats, social links
    projects.ts         ← every project card and its case study
    writing.ts          ← Medium articles (title, date, summary, topic, cover)
    skills.ts           ← skill groups and where each is used
    experience.ts       ← roles, newest first, plus other internships
    education.ts
    certifications.ts
    interests.ts        ← research interests
    images.ts           ← list of exported images (sizes and widths)
    types.ts            ← the shape each content file must follow
  data/                 ← JSON behind the charts (GitHub activity, Olympics, recommender, AutoML)
  charts/               ← small SVG chart components (line, columns, bars, donut)
  sections/             ← one component per section, plus registry.tsx
  components/           ← header, hero, project card and case-study dialog, data stories, icons
  styles/tokens.css     ← colours, fonts, type scale, spacing
  assets/fonts/         ← slimmed serif font (see scripts/slim-serif.py)
worker/                 ← Cloudflare Worker: serves /api/medium, the newest posts from the Medium RSS feed
wrangler.jsonc          ← Cloudflare settings: Worker name, static files folder (dist)
public/
  images/projects/      ← project screenshots (WebP, several widths)
  images/blog/          ← article covers
  og-image.jpg          ← preview image for LinkedIn, WhatsApp and X shares
scripts/
  prerender.mjs         ← turns the app into static HTML, writes sitemap.xml and robots.txt
  export-image.py       ← makes the WebP sizes for a new image
  slim-serif.py         ← regenerates the slimmed serif font
analysis/
  portfolio-data.ipynb  ← the notebook that produced src/data/*.json
```

Content is separate from layout: you edit the files in `src/content/` and never need to touch a component to change what the site says.

---

## Updating the site

### Reorder, hide or rename sections

Open `src/site.config.ts`. The `sections` list is the page, top to bottom (the hero always comes first).

- **Move a section:** cut its `{ ... }` block and paste it where you want it.
- **Hide a section:** set `enabled: false`. Its content file is kept for later.
- **Rename:** change `title` (the heading), `kicker` (the small label above it) or `navLabel` (the menu). Remove `navLabel` to keep a section out of the menu.

### Change the roles in the hero

Edit `roles` in `src/content/profile.ts`. The hero types them one after another; the page title and search-engine data use the same list.

### Add a project

1. Export its screenshot (optional):
   ```bash
   pip install pillow
   python3 scripts/export-image.py ~/Pictures/my-screenshot.png projects/my-project
   ```
   The script writes `public/images/projects/my-project-480.webp` (and 960, 1400) and prints one line. Paste that line into the list in `src/content/images.ts`.
2. Open `src/content/projects.ts`, copy an existing project and paste it where it should appear.
3. Change every field:
   - `id`: unique, lowercase, no spaces.
   - `category`: one of the five filter groups listed in `src/content/types.ts`.
   - `featured: true` puts it in the first, larger row.
   - `cover`: `pic('projects/my-project', 'alt text')` for a screenshot, or one of the drawn covers `'recommender'`, `'api'`, `'terminal'`, `'notebook'`.
   - `metrics`: up to three headline numbers. Only measured, documented results.
   - Optional: `role`, `problem`, `approach`, `highlights`, `applications`, `demo`, `writeup`, `gallery` (more screenshots), `diagram` (the site draws it from a list of steps; copy the format from AutoML Agent).
4. Run `npm run build` to check it.

### Add a blog post

New Medium posts appear on the live site on their own: the Worker reads the newest posts from Medium's feed (cached for an hour) and adds any the list does not have yet.

To give a post a summary, topic and cover of your own, add it to `src/content/writing.ts`:

1. Save its cover with `python3 scripts/export-image.py cover.png blog/short-name` and paste the printed line into `src/content/images.ts`.
2. Copy an article object in `writing.ts`, put it at the top (newest first) and fill in `title`, `date`, `isoDate`, `summary`, `href` (the Medium link), `topic` and `tags`.

### Remove a project, certificate, article or role

Delete its `{ ... }` block (including the trailing comma) from the content file.

### Add experience

In `src/content/experience.ts`, copy an entry and edit it. The list runs oldest first, the order the timeline reads in. To show the newest role at the top instead, set `experienceOrder: 'newest-first'` in `src/site.config.ts`.

- `kind` is `'volunteer'`, `'internship'`, `'training'` or `'job'` and sets the timeline icon.
- `tags` are small labels such as `'Part-time'` or `'Remote'`.
- `current: true` marks the role you hold now (teal highlight and a "Current role" label). Also update `now` in `profile.ts`, which shows the current role in the hero.
- `learned` lists the skills from that role as chips.

### Add a certification

In `src/content/certifications.ts`, copy an entry and set its `group` to one of the groups listed at the top of that file (add a group there to create a new heading).

- `credential`: the public verification URL. Leave it out if there isn't one.
- `summary`: one or two sentences on what it covered.
- `image`: a photo or scan of the certificate. Export it with `python3 scripts/export-image.py photo.jpg certificates/short-name`, paste the printed line into `src/content/images.ts`, then use `pic('certificates/short-name', 'alt text')`. Visitors can open it full size.

### Update education

Edit `src/content/education.ts`. `results` takes any number of `{ label, value }` pairs (for example `{ label: 'GPA', value: '3.95' }`) and shows them as highlighted figures.

### Refresh the charts

The charts read the JSON files in `src/data/`. They are a snapshot from 8 December 2026. To refresh them, open `analysis/portfolio-data.ipynb`, follow the note at the top (clone your public repositories into one folder and point `REPOS` at it), run it, and copy the files it writes into `src/data/`. The hero's commit count and the "Commits per month" chart update from the same file.

### Change your photo

Replace `public/images/kopila-devkota.webp` and `.jpg` (portrait, 4:5, at least 368 × 460) and update `width`/`height` in `profile.ts` if the size changes. The share image `public/og-image.jpg` (1200 × 630) has the photo in it too; replace it as well.

### Show your phone number

Set `showPhone: true` in `src/site.config.ts`. It is off by default because the page is public.

### Change colours or fonts

Edit `src/styles/tokens.css`. Every colour, font and size on the site comes from there. The file has one block for the dark theme and one for the light theme; change a colour in both.

### Light and dark theme

Visitors switch theme with the sun/moon button in the header, and their choice is remembered on that device. Until they choose, the site follows their device setting. The small script in `index.html` applies the theme before the page appears, so it never flashes the wrong colours.

### Use a custom domain

1. In Cloudflare, open the Worker, then **Settings → Domains & Routes → Add → Custom domain**.
2. Change `url` in `src/site.config.ts` to the new address so canonical links, the sitemap and share previews use it.

---

## Deploying on Cloudflare Workers (free)

Every push to `main` rebuilds and publishes the site automatically once this is set up. The settings live in `wrangler.jsonc`, so Cloudflare does not try to reconfigure the project.

1. Sign in at https://dash.cloudflare.com (a free account is enough).
2. Optional, for a tidy address: on **Workers & Pages**, click the pencil next to **Subdomain** and change it to `kopiladevkota`.
3. Choose **Create application → From Git repository → Continue with GitHub**, authorise Cloudflare for the `kportfolio` repository and select it.
4. Settings:
   - Project name: `portfolio` (must match `name` in `wrangler.jsonc`)
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy` (the default)
   - Node version comes from `.node-version` (22).
5. **Deploy.** The first build takes a minute or two. The site is then at `https://portfolio.<your-subdomain>.workers.dev`. If that differs from `url` in `src/site.config.ts`, update `url` and push.

The Worker in `worker/` only runs for `/api/medium`; everything else is served straight from the static files. The free plan includes 100,000 Worker requests a day.

`public/_headers` sets caching and basic security headers. No redirects are needed, because the site is a single page.

---

## Quality checks used

- Accessibility: axe-core (WCAG 2.1 AA rules) at desktop and mobile widths in both themes, with no violations. Keyboard focus is visible, the case-study dialog returns focus to its card, and every animation stops when the visitor asks for reduced motion.
- Lighthouse on the production build: desktop 99 for performance and 100 for accessibility, best practices and SEO; mobile 82 for performance (simulated slow 4G) and 100 for the rest.
- No console errors; no horizontal overflow at 390, 900 or 1440 px.
- Every number on the site comes from Kopila's own repositories, exported metrics, notebooks or published write-ups; `analysis/portfolio-data.ipynb` shows how the chart data was computed.
