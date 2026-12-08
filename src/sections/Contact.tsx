import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { Section } from '../components/Section';
import { profile } from '../content/profile';
import { site, type SectionConfig } from '../site.config';

export function Contact({ config }: { config: SectionConfig }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <Section config={config} className="section--ink">
      <div className="contact">
        <p className="contact__lead">
          Hiring for AI/ML or data roles, running a research project, or building something where retrieval, agents or
          explainable models would help? Write to me.
        </p>

        <div className="contact__email">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <button type="button" className="button button--ghost contact__copy" onClick={copy}>
            {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
            {copied ? 'Copied' : 'Copy address'}
          </button>
          <span className="visually-hidden" aria-live="polite">
            {copied ? 'Email address copied to clipboard' : ''}
          </span>
        </div>

        <dl className="contact__meta">
          <div>
            <dt>Based in</dt>
            <dd>
              {profile.location} ({profile.timezone})
            </dd>
          </div>
          {site.showPhone && (
            <div>
              <dt>Phone</dt>
              <dd>
                <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a>
              </dd>
            </div>
          )}
          <div>
            <dt>Elsewhere</dt>
            <dd>
              <ul className="contact__links">
                {profile.socials.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="me noopener">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </div>
    </Section>
  );
}
