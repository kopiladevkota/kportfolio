import { useEffect, useRef, useState } from 'react';
import { BadgeCheck, Expand, X } from 'lucide-react';
import { Section } from '../components/Section';
import { Icon } from '../components/Icon';
import { Picture } from '../components/Picture';
import { certificationGroups, certifications } from '../content/certifications';
import type { Certification } from '../content/types';
import type { SectionConfig } from '../site.config';

export function Certifications({ config }: { config: SectionConfig }) {
  const [open, setOpen] = useState<Certification | null>(null);

  return (
    <Section config={config}>
      <div className="certs">
        {certificationGroups.map((g) => {
          const items = certifications.filter((c) => c.group === g.name);
          if (items.length === 0) return null;
          return (
            <section key={g.name} className="certs__group" aria-labelledby={`certs-${slug(g.name)}`}>
              <h3 id={`certs-${slug(g.name)}`} className="certs__heading" data-reveal>
                <span className="certs__heading-icon">
                  <Icon name={g.icon} size={18} />
                </span>
                {g.name}
                <span className="certs__count">{items.length}</span>
              </h3>
              <ul className="cert-grid">
                {items.map((c) => (
                  <li key={`${c.issuer}-${c.title}`} className={`cert spot${c.image ? ' cert--image' : ''}`} data-reveal>
                    {!c.image && (
                      <div className="cert__thumb cert__thumb--plain" aria-hidden="true">
                        <Icon name="certificate" size={34} />
                        <span>{c.issuer}</span>
                      </div>
                    )}
                    {c.image && (
                      <button type="button" className="cert__thumb" onClick={() => setOpen(c)}>
                        <Picture pic={c.image} sizes="(min-width: 64rem) 22rem, 100vw" />
                        <span className="cert__zoom">
                          <Expand size={16} aria-hidden="true" /> View certificate
                          <span className="visually-hidden">: {c.title}</span>
                        </span>
                      </button>
                    )}
                    <div className="cert__body">
                      <p className="cert__issuer">
                        {c.issuer}
                        {c.date && <span> · {c.date}</span>}
                      </p>
                      <h4>{c.title}</h4>
                      {c.summary && <p className="cert__summary">{c.summary}</p>}
                      {c.certificateId && (
                        <p className="cert__id">
                          Certificate ID <code>{c.certificateId}</code>
                        </p>
                      )}
                      {c.credential && (
                        <a className="textlink" href={c.credential} target="_blank" rel="noopener">
                          <BadgeCheck size={16} aria-hidden="true" /> {c.credentialLabel ?? 'Verify credential'}
                          <span className="visually-hidden">: {c.title}</span>
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
      <CertViewer cert={open} onClose={() => setOpen(null)} />
    </Section>
  );
}

function slug(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}

/** Full-size certificate in a native <dialog>; Escape or a click outside closes it. */
function CertViewer({ cert, onClose }: { cert: Certification | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (cert && !d.open) {
      d.showModal();
      document.documentElement.classList.add('modal-open');
    }
    if (!cert && d.open) d.close();
  }, [cert]);

  return (
    <dialog
      ref={ref}
      className="modal lightbox"
      aria-labelledby="lightbox-title"
      onClose={() => {
        document.documentElement.classList.remove('modal-open');
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close();
      }}
    >
      {cert?.image && (
        <figure className="lightbox__figure">
          <button type="button" className="modal__close" onClick={() => ref.current?.close()} aria-label="Close certificate">
            <X />
          </button>
          <Picture pic={cert.image} sizes="(min-width: 64rem) 60rem, 100vw" eager />
          <figcaption>
            <span id="lightbox-title">{cert.title}</span>
            <span className="lightbox__meta">
              {cert.issuer}
              {cert.date ? ` · ${cert.date}` : ''}
            </span>
          </figcaption>
        </figure>
      )}
    </dialog>
  );
}
