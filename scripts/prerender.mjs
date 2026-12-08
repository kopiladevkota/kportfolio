// Turns the built single-page app into static HTML so search engines,
// social previews and slow connections see the full content immediately.
// Runs after `vite build` (client) and `vite build --ssr` (server bundle).
import { readFile, readdir, writeFile, rm } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const { render, head, siteUrl } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);

const templatePath = path.join(dist, 'index.html');
const template = await readFile(templatePath, 'utf8');
if (!template.includes('<!--app-html-->') || !template.includes('<!--head-tags-->')) {
  throw new Error('dist/index.html is missing the <!--app-html--> or <!--head-tags--> placeholder.');
}

let html = template.replace('<!--head-tags-->', head()).replace('<!--app-html-->', render());

// Inline the stylesheet (about 6 kB compressed) so the first paint does not
// wait for a second request, and preload the serif used by the hero heading.
const assets = await readdir(path.join(dist, 'assets'));
const cssLink = html.match(/<link rel="stylesheet"[^>]*href="\/assets\/([^"]+\.css)"[^>]*>/);
if (cssLink) {
  const css = await readFile(path.join(dist, 'assets', cssLink[1]), 'utf8');
  html = html.replace(cssLink[0], `<style>${css}</style>`);
}
const heroFont = assets.find((f) => /^source-serif-4-latin-opsz-normal-.*\.woff2$/.test(f));
if (heroFont && process.env.PRELOAD_FONT !== '0') {
  html = html.replace('</title>', `</title>\n    <link rel="preload" href="/assets/${heroFont}" as="font" type="font/woff2" crossorigin />`);
}
await writeFile(templatePath, html);

// sitemap.xml and robots.txt follow the site URL in src/site.config.ts.
const today = new Date().toISOString().slice(0, 10);
await writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`,
);
await writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);

await rm(ssrDir, { recursive: true, force: true });
console.log(`Pre-rendered ${templatePath} (${(html.length / 1024).toFixed(1)} kB), sitemap.xml and robots.txt for ${siteUrl}`);
