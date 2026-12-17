import { site } from '../data/site';
import Reveal from './Reveal';

const socials = [
  { label: 'GitHub', href: site.github },
  { label: 'LinkedIn', href: site.linkedin },
  { label: 'Email', href: `mailto:${site.email}` },
];

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal className="head">
          <div>
            <p className="kicker">06 / contact</p>
            <h2>Get in touch.</h2>
          </div>
          <p className="lead">
            I’m always open to discussing new projects, creative ideas or opportunities to be part of your visions.
          </p>
        </Reveal>

        <div className="contact__grid">
          <Reveal>
            <dl className="contact__list">
              <div>
                <dt className="mono">email</dt>
                <dd>
                  <a href={`mailto:${site.email}`} className="link">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="mono">location</dt>
                <dd>{site.location}</dd>
              </div>
              <div>
                <dt className="mono">elsewhere</dt>
                <dd className="contact__links">
                  {socials.map(({ label, href }) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith('mailto:') ? undefined : '_blank'}
                      rel="noreferrer"
                      aria-label={label}
                      className="link"
                    >
                      {label}
                    </a>
                  ))}
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal className="contact__note" delay={0.1}>
            <h3>Let’s talk.</h3>
            <p>
              The quickest way to reach me is email. Tell me a bit about what you have in mind and I’ll get back to you.
            </p>
            <div className="actions">
              <a href={`mailto:${site.email}?subject=${encodeURIComponent('Hello from your portfolio')}`} className="btn">
                Email me
              </a>
              <a href={site.linkedin} target="_blank" rel="noreferrer" className="btn btn--ghost">
                Connect on LinkedIn
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
