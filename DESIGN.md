# Design notes

## Idea

A night-sky data lab. The page is dark navy with gold and teal light, so charts, metrics and screenshots read the way they do on an analyst's dashboard. It sells Kopila as someone who works with data rather than describing it: the numbers on the page come from her own repositories, notebooks and exported model metrics, and several of them can be played with.

## The memorable parts

- **Hero.** A slow particle network drawn on a canvas (the "sparks"), a typed line cycling through her four roles, and her portrait in an orbit ring with four live figures from her work: commits since 2024, public repositories, records analysed in one dashboard and articles published.
- **Data stories.** Interactive charts rebuilt from her projects: 120 years of Summer Olympics (switch between nations, athletes, events and share of women), the all-time medal table, the AutoML Agent's feature importances and a working film recommender that uses the same cosine-similarity pipeline as her project.
- **Case studies.** Each project card opens a dialog with a screenshot gallery, headline metrics, the problem, the approach, a drawn architecture diagram and, where there is one, the matching data story.

Everything else stays quiet: cards, a timeline and plain lists.

## Two themes

The dark theme is the night sky; the light theme is the same observatory by day: cool paper white, white cards, and darker gold and teal so text stays readable (every text colour passes WCAG AA in both themes). Drawn project covers stay dark in both themes, like screenshots of an app. The header button switches theme and remembers the choice; without one, the device setting decides.

## Tokens (src/styles/tokens.css), dark theme

| Role | Value |
| --- | --- |
| Background | `#070b16`, raised `#0b1222` |
| Cards | `#0f182d`, hover `#142039` |
| Text | `#e8edf6`, secondary `#c3cddd`, muted `#94a3b8` |
| Gold (primary accent, calls to action, metrics) | `#f2b84b` |
| Teal (data, links, chart series) | `#2dd4bf` |
| Violet, rose, sky (extra chart series and skill icons) | `#a78bfa`, `#fb7185`, `#60a5fa` |

Type: Source Serif 4 for headings and the name (a slimmed variable font with optical sizes 20 to 60), IBM Plex Sans for body text and IBM Plex Mono for figures, dates, tags and code-like labels. All self-hosted.

## Motion

- Hero entrance, canvas, typed roles and the orbit run once or loop gently; sections fade in as they scroll into view; cards follow the pointer with a soft spotlight.
- The canvas pauses when the hero leaves the screen or the tab is hidden.
- With reduced motion requested, the canvas draws a single still frame, the roles change without typing and nothing slides in.

## Charts

Hand-written SVG components in `src/charts/` (line, columns, horizontal bars, donut). No chart library: they are small, pre-render to static HTML, and take the site's colours and fonts. Each chart states its source under it.

## Content rules

- No skill percentages or proficiency meters. Skills are grouped and each group says which projects use it.
- Metrics are only those she measured and published (exported model metrics, notebook outputs, dataset sizes).
- Copy is written from her point of view, in plain British English.
