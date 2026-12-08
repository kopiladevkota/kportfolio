import { Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../content/profile';
import { projects } from '../content/projects';
import { WorkflowFigure } from './WorkflowFigure';

export function Hero() {
  const github = profile.socials.find((s) => s.label === 'GitHub');
  const linkedin = profile.socials.find((s) => s.label === 'LinkedIn');

  return (
    <section className="hero" id="top" aria-labelledby="hero-name">
      <div className="hero__inner">
        <div className="hero__text">
          <h1 id="hero-name" className="hero__name">
            {profile.name}
          </h1>
          <p className="hero__role">
            {profile.role} in {profile.location}
          </p>
          <p className="hero__standfirst">{profile.standfirst}</p>

          <div className="hero__actions">
            <a className="button button--light" href={`mailto:${profile.email}`}>
              <Mail aria-hidden="true" />
              Email me
            </a>
            {github && (
              <a className="button button--ghost" href={github.href} rel="me noopener" target="_blank">
                <Github aria-hidden="true" />
                GitHub
              </a>
            )}
            {linkedin && (
              <a className="button button--ghost" href={linkedin.href} rel="me noopener" target="_blank">
                <Linkedin aria-hidden="true" />
                LinkedIn
              </a>
            )}
          </div>
        </div>

        <div className="hero__portrait">
          <picture>
            <source srcSet={`${profile.photo.src}.webp`} type="image/webp" />
            <img
              src={`${profile.photo.src}.jpg`}
              width={profile.photo.width}
              height={profile.photo.height}
              alt={profile.photo.alt}
              fetchPriority="high"
              decoding="async"
            />
          </picture>
        </div>

        <WorkflowFigure stages={profile.workflow} projects={projects} />
      </div>
    </section>
  );
}
