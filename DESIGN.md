# Design notes

## Idea

The site is set like a short research monograph about one person's work. Projects are written as case studies with numbered, captioned figures; supporting facts (stack, dates, links) sit in margin notes beside the text, in the manner of Edward Tufte's books. The aim is for a recruiter to skim it in a minute and for an engineer or researcher to find the substance they need to judge it.

## The one memorable element

**Figure 1**, in the hero, shows five stages of the work (data, models, retrieval, agents, explanation) as points with a smooth curve fitted through them, like a plotted series. Each point links to the project that demonstrates that stage. The curve is revealed once on page load, the only animation that runs without the visitor doing something, and it is skipped when the visitor has asked for reduced motion.

## Tokens

| Role | Value | Notes |
| --- | --- | --- |
| Paper (ivory) | `#f5f3eb` | Page background |
| Paper, deep | `#ece8dc` | Figure plates |
| Ink (Prussian navy) | `#13233f` | Hero, header, contact, headings |
| Text (charcoal) | `#24272d` | Body copy, 13.5:1 on paper |
| Muted | `#555b66` | Captions and notes, 6.2:1 on paper |
| Accent (verdigris) | `#2b6e61` | Links and markers, 5.4:1 on paper |
| Accent on navy | `#8fcab9` | 8.5:1 on ink |

Verdigris is the green patina on old brass instruments. It was chosen instead of the usual terracotta or gold so the palette reads as scientific rather than decorative.

**Type:** Source Serif 4 (variable, with optical sizes) for reading and headings, and IBM Plex Sans for the interface, diagrams and small data. The scale is a major third (1.25) on an 18 px base. Body measure is capped at 40 rem (about 70 characters).

**Layout:** a three-column grid on wide screens (section title rail 12.5 rem, main column 40 rem, margin 15 rem). Below 1200 px the rail folds above the content, below 992 px the margin notes move under the text, and below 640 px Figure 1 and the diagrams turn vertical.

## Deliberately avoided

Skill percentage bars, stat counters, identical rounded cards with drop shadows, gradient washes, glassmorphism, all-caps eyebrow labels, and scroll-triggered fade-ins on every section.
