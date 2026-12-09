import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import { profile } from './content/profile';
import { education } from './content/education';
import { skills } from './content/skills';
import { site } from './site.config';

/** Used by scripts/prerender.mjs to turn the app into static HTML. */
export function render(): string {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Everything that belongs in <head>: SEO, social cards and structured data. */
export function head(): string {
  const url = `${site.url}/`;
  const image = `${site.url}/og-image.jpg`;
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.roles,
    url,
    image: `${site.url}${profile.photo.src}.jpg`,
    email: `mailto:${profile.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Kathmandu', addressCountry: 'NP' },
    ...(profile.now ? { worksFor: { '@type': 'Organization', name: profile.now.organisation } } : {}),
    alumniOf: education.map((e) => ({ '@type': 'EducationalOrganization', name: e.institution })),
    knowsAbout: skills.flatMap((g) => g.items).slice(0, 24),
    sameAs: profile.socials.map((s) => s.href),
  };

  return [
    `<title>${esc(site.title)}</title>`,
    `<meta name="description" content="${esc(site.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta name="author" content="${esc(site.name)}" />`,
    `<meta property="og:type" content="profile" />`,
    `<meta property="og:title" content="${esc(site.title)}" />`,
    `<meta property="og:description" content="${esc(site.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(`${site.name}, ${profile.roles.join(', ')}`)}" />`,
    `<meta property="profile:first_name" content="${esc(profile.firstName)}" />`,
    `<meta property="profile:last_name" content="${esc(profile.lastName)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(site.title)}" />`,
    `<meta name="twitter:description" content="${esc(site.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<script type="application/ld+json">${JSON.stringify(person).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ');
}

export const siteUrl = site.url;
