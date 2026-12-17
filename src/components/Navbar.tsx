import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Github, Linkedin } from 'lucide-react';
import { cn } from '../utils/cn';
import { site } from '../data/site';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter((el): el is Element => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(`#${e.target.id}`); });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <nav className={cn('nav', (scrolled || isOpen) && 'nav--scrolled')}>
      <div className="container nav__bar">
        <a href="#" className="nav__mark" aria-label={site.name}>
          <b>&gt;</b> netra_nyaupane<span className="caret" aria-hidden="true" />
        </a>

        {/* Desktop Nav */}
        <div className="nav__links">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="nav__link" aria-current={active === link.href ? 'true' : undefined}>
              {link.name}
              {active === link.href && <motion.span layoutId="nav-dot" className="nav__dot" />}
            </a>
          ))}
          <a href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="nav__icon">
            <Github size={18} />
          </a>
          <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="nav__icon">
            <Linkedin size={18} />
          </a>
          <a href={`mailto:${site.email}`} className="btn btn--ghost" style={{ minHeight: 40, marginLeft: 8 }}>
            Email me
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="nav__toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="nav__sheet"
          >
            <div className="container">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} onClick={() => setIsOpen(false)}>
                  {link.name}
                </a>
              ))}
              <div className="nav__socials">
                <a href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="link">
                  GitHub
                </a>
                <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="link">
                  LinkedIn
                </a>
                <a href={`mailto:${site.email}`} aria-label="Email" className="link">
                  Email
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
