import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Resume from './components/Resume';
import Contact from './components/Contact';
import { site } from './data/site';

const footerLinks = [
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Resume', href: '#resume' },
  { name: 'GitHub', href: site.github },
  { name: 'LinkedIn', href: site.linkedin },
];

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <About />
        <Experience />
        <Skills />
        <Resume />
        <Contact />
      </main>

      <footer className="foot">
        <div className="container">
          <div className="foot__row">
          <p className="mono" style={{ color: 'var(--ink)' }}>&gt; netra_nyaupane</p>
          <nav className="foot__links" aria-label="Footer">
            {footerLinks.map((l) => (
              <a key={l.name} href={l.href} className="link" {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>
                {l.name}
              </a>
            ))}
          </nav>
          </div>
          <p className="foot__legal">
            © {new Date().getFullYear()} Netra Nyaupane. Built with React and Tailwind.
          </p>
        </div>
      </footer>
    </MotionConfig>
  );
}
