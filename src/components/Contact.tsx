import { site } from '../data/site';

const socials = [
  { label: 'GitHub', href: site.github },
  { label: 'LinkedIn', href: site.linkedin },
  { label: 'Email', href: `mailto:${site.email}` },
];

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="grid12">
          <div className="head">
            <h2>Get in touch.</h2>
          </div>
          <p className="aside lead">
            I’m always open to discussing new projects, creative ideas or opportunities to be part of your visions.
          </p>
        </div>

        <div className="grid12">
          <dl className="contact__list">
            <div>
              <dt className="label">Email</dt>
              <dd>
                <a href={`mailto:${site.email}`} className="link">
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="label">Location</dt>
              <dd>{site.location}</dd>
            </div>
            <div>
              <dt className="label">Elsewhere</dt>
              <dd className="index__links">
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

          <div className="contact__note">
            <h3>Let’s talk.</h3>
            <p>
              The quickest way to reach me is email. Tell me a bit about what you have in mind and I’ll get back to you.
            </p>
            <div className="actions">
              <a href={`mailto:${site.email}?subject=${encodeURIComponent('Hello from your portfolio')}`} className="btn">
                Email me
              </a>
              <a href={site.linkedin} target="_blank" rel="noreferrer" className="btn btn--quiet">
                Connect on LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
