import { useState } from 'react';
import { Check, Copy, MapPin, Send } from 'lucide-react';
import { Icon } from '../components/Icon';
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
    <Section config={config}>
      <div className="contact spot" data-reveal>
        <div className="contact__main">
          <p className="contact__lead">
            Hiring for a data science, data analyst, statistical programming or AI/ML role? Running a research project, or need a dashboard or an AI assistant
            built on your data? I would like to hear about it.
          </p>
          <div className="contact__email">
            <a className="btn btn--gold" href={`mailto:${profile.email}`}>
              <Send size={18} aria-hidden="true" /> Email me
            </a>
            <button type="button" className="btn btn--line" onClick={copy}>
              {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
              {copied ? 'Copied' : profile.email}
            </button>
            <span className="visually-hidden" aria-live="polite">
              {copied ? 'Email address copied to clipboard' : ''}
            </span>
          </div>
          <p className="contact__where">
            <MapPin size={16} aria-hidden="true" /> {profile.location} ({profile.timezone})
            {site.showPhone && (
              <>
                {' · '}
                <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a>
              </>
            )}
          </p>
        </div>
        <ul className="contact__links">
          {profile.socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="me noopener">
                <Icon name={s.label} size={20} />
                <span>{s.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
