// Cloudflare Pages Function: GET /api/medium
//
// Reads the public Medium RSS feed for @kopiladevkota7 and returns the posts as
// JSON, so the blog section can show new articles without a redeploy.
// Runs on Cloudflare's free Workers plan; responses are cached for an hour.
// If Medium is unreachable the site simply shows the curated list in
// src/content/writing.ts.

const FEED = 'https://medium.com/feed/@kopiladevkota7';

const pick = (xml, tag) => {
  const m = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`));
  return m ? m[1].replace(/^\s*<!\[CDATA\[\s*|\s*\]\]>\s*$/g, '').trim() : '';
};

export function parseFeed(xml) {
  const items = [];
  for (const m of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const block = m[1];
    const content = pick(block, 'content:encoded');
    const image = (content.match(/<img[^>]+src="(https:\/\/cdn-images-1\.medium\.com\/[^"]+)"/) || [])[1];
    const categories = [...block.matchAll(/<category>([\s\S]*?)<\/category>/g)].map((c) => c[1].replace(/<!\[CDATA\[\s*|\s*\]\]>/g, '').trim());
    const date = new Date(pick(block, 'pubDate'));
    items.push({
      title: pick(block, 'title'),
      link: pick(block, 'link').split('?')[0],
      isoDate: Number.isNaN(date.getTime()) ? '' : date.toISOString(),
      categories,
      image: image ? image.replace('/max/1024/', '/max/960/') : undefined,
    });
  }
  return items.filter((i) => i.title && i.link);
}

export async function onRequestGet() {
  try {
    const res = await fetch(FEED, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; kopiladevkota-portfolio/1.0)', Accept: 'application/rss+xml, application/xml' },
      cf: { cacheTtl: 3600, cacheEverything: true },
    });
    if (!res.ok) throw new Error(`Medium answered ${res.status}`);
    const items = parseFeed(await res.text());
    return new Response(JSON.stringify({ items }), {
      headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=3600' },
    });
  } catch (err) {
    return new Response(JSON.stringify({ items: [], error: String(err) }), {
      status: 502,
      headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
    });
  }
}
