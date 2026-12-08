import { useEffect, useState } from 'react';
import { ArrowUpRight, Rss } from 'lucide-react';
import { Picture } from '../components/Picture';
import { Section } from '../components/Section';
import { articles } from '../content/writing';
import type { Article, ArticleTopic } from '../content/types';
import { site, type SectionConfig } from '../site.config';

interface FeedItem {
  title: string;
  link: string;
  isoDate: string;
  categories: string[];
  image?: string;
}

const slugId = (url: string) => url.split('?')[0].split('-').pop() ?? url;
const topics: ('All' | ArticleTopic)[] = ['All', ...Array.from(new Set(articles.map((a) => a.topic)))];

/**
 * Posts from content/writing.ts, plus any newer post found in the live Medium
 * feed (functions/api/medium.js on Cloudflare Pages). If the feed is not
 * reachable, the curated list stands on its own.
 */
export function Blog({ config }: { config: SectionConfig }) {
  const [extra, setExtra] = useState<Article[]>([]);
  const [topic, setTopic] = useState<'All' | ArticleTopic>('All');

  useEffect(() => {
    const known = new Set(articles.map((a) => slugId(a.href)));
    const ctrl = new AbortController();
    fetch('/api/medium', { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { items?: FeedItem[] } | null) => {
        if (!data?.items) return;
        const fresh = data.items
          .filter((it) => !known.has(slugId(it.link)))
          .map<Article>((it) => ({
            title: it.title,
            date: new Date(it.isoDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            isoDate: it.isoDate,
            summary: 'New on Medium.',
            href: it.link.split('?')[0],
            topic: 'AI engineering',
            tags: it.categories.slice(0, 3),
            cover: it.image ? { src: it.image, width: 960, height: 640, widths: [], alt: '' } : undefined,
          }));
        if (fresh.length) setExtra(fresh);
      })
      .catch(() => {});
    return () => ctrl.abort();
  }, []);

  const all = [...extra, ...articles].sort((a, b) => b.isoDate.localeCompare(a.isoDate));
  const shown = all.filter((a) => topic === 'All' || a.topic === topic);
  const [lead, ...rest] = shown;

  return (
    <Section config={config}>
      <div className="blog-bar" data-reveal>
        <div className="filters" role="group" aria-label="Filter articles by topic">
          {topics.map((t) => (
            <button key={t} type="button" aria-pressed={topic === t} onClick={() => setTopic(t)}>
              {t} <span className="filters__count">{t === 'All' ? all.length : all.filter((a) => a.topic === t).length}</span>
            </button>
          ))}
        </div>
        <a className="btn btn--line btn--sm" href={site.medium} target="_blank" rel="noopener">
          <Rss size={16} aria-hidden="true" /> Follow on Medium
        </a>
      </div>

      {lead && (
        <a className="post post--lead spot" href={lead.href} target="_blank" rel="noopener" data-reveal>
          <div className="post__media">
            <Cover article={lead} sizes="(min-width: 64rem) 40rem, 100vw" />
          </div>
          <div className="post__body">
            <p className="post__meta">
              <span className="chip chip--cat">{lead.topic}</span>
              <time dateTime={lead.isoDate.slice(0, 10)}>{lead.date}</time>
            </p>
            <h3>{lead.title}</h3>
            <p>{lead.summary}</p>
            <span className="post__more">
              Read on Medium <ArrowUpRight size={16} aria-hidden="true" />
            </span>
          </div>
        </a>
      )}

      <ul className="posts">
        {rest.map((a) => (
          <li key={a.href} data-reveal>
            <a className="post spot" href={a.href} target="_blank" rel="noopener">
              <div className="post__media">
                <Cover article={a} sizes="(min-width: 64rem) 24rem, 100vw" />
              </div>
              <div className="post__body">
                <p className="post__meta">
                  <span className="chip chip--cat">{a.topic}</span>
                  <time dateTime={a.isoDate.slice(0, 10)}>{a.date}</time>
                </p>
                <h3>{a.title}</h3>
                <p>{a.summary}</p>
                <ul className="tags tags--sm" aria-label="Tags">
                  {a.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Cover({ article, sizes }: { article: Article; sizes: string }) {
  const c = article.cover;
  if (!c) return <div className="post__placeholder" aria-hidden="true" />;
  if (c.widths.length === 0) return <img src={c.src} alt={c.alt} loading="lazy" decoding="async" width={c.width} height={c.height} />;
  return <Picture pic={c} sizes={sizes} />;
}
