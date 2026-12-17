import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { site } from '../data/site';
import { projects } from '../data/projects';
import NetworkCanvas from './NetworkCanvas';

const stacks = ['Python', 'Java', 'React', 'Spring Boot', 'the web'];

type Seg = { t: string; c?: 'p' | 'k' | 's' };

function useTerminal(lines: Seg[][], still: boolean) {
  const total = useMemo(() => lines.reduce((n, l) => n + l.reduce((m, s) => m + s.t.length, 0) + 1, 0), [lines]);
  const [count, setCount] = useState(still ? total : 0);
  useEffect(() => {
    if (still) { setCount(total); return; }
    let i = 0;
    const id = window.setInterval(() => {
      i += 2;
      setCount(Math.min(i, total));
      if (i >= total) window.clearInterval(id);
    }, 22);
    return () => window.clearInterval(id);
  }, [still, total]);
  return count;
}

export default function Hero() {
  const still = !!useReducedMotion();
  const [stackIdx, setStackIdx] = useState(0);

  useEffect(() => {
    if (still) return;
    const id = window.setInterval(() => setStackIdx((i) => (i + 1) % stacks.length), 2200);
    return () => window.clearInterval(id);
  }, [still]);

  const lines: Seg[][] = useMemo(() => [
    [{ t: '$ ', c: 'p' }, { t: 'whoami' }],
    [{ t: site.name }],
    [{ t: '$ ', c: 'p' }, { t: 'cat profile.json' }],
    [{ t: '{' }],
    [{ t: '  "role": ', c: 'k' }, { t: '"Software Engineer"', c: 's' }, { t: ',' }],
    [{ t: '  "company": ', c: 'k' }, { t: '"Goldman Sachs"', c: 's' }, { t: ',' }],
    [{ t: '  "school": ', c: 'k' }, { t: '"Fisk University, B.S. CS"', c: 's' }, { t: ',' }],
    [{ t: '  "gpa": ', c: 'k' }, { t: `"${site.gpa}"`, c: 's' }, { t: ',' }],
    [{ t: '  "location": ', c: 'k' }, { t: `"${site.location}"`, c: 's' }],
    [{ t: '}' }],
    [{ t: '$ ', c: 'p' }, { t: 'ls projects/' }],
    [{ t: projects.map((p) => p.title.toLowerCase().replace(/\s+/g, '-')).join('  ') }],
  ], []);

  const count = useTerminal(lines, still);

  let left = count;
  const rendered = lines.map((line, li) => {
    const segs = line.map((s, si) => {
      if (left <= 0) return null;
      const text = s.t.slice(0, left);
      left -= s.t.length;
      return <span key={si} className={s.c}>{text}</span>;
    });
    const showBreak = left > 0;
    left -= 1;
    return <span key={li}>{segs}{showBreak && '\n'}</span>;
  });

  return (
    <section className="hero" aria-labelledby="hero-name">
      <NetworkCanvas className="hero__bg" />
      <div className="hero__fade" aria-hidden="true" />

      <div className="container hero__grid">
        <div>
          <motion.p className="kicker" initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            Software engineer at Goldman Sachs
          </motion.p>
          <motion.h1
            id="hero-name"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            Netra <span className="grad">Nyaupane</span>
          </motion.h1>

          <motion.div className="rotator" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}>
            <span className="rotator__prompt">&gt;</span>
            <span>building with</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={stacks[stackIdx]}
                style={{ color: 'var(--signal)' }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {stacks[stackIdx]}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          <motion.p
            className="lead"
            style={{ marginTop: 20 }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
          >
            Fisk University Computer Science graduate. I specialize in Python, Java, and modern web technologies to create impactful digital experiences.
          </motion.p>

          <motion.div className="actions" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.55 }}>
            <a href="#projects" className="btn">View Projects</a>
            <a href="#resume" className="btn btn--ghost">Resume</a>
          </motion.div>
        </div>

        <motion.div
          className="term"
          initial={{ opacity: 0, y: 32, rotateX: 8 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformPerspective: 1200 }}
        >
          <div className="term__bar mono">
            <span>~/netra</span>
            <span>zsh</span>
          </div>
          <pre className="term__body" aria-label={`Profile: ${site.name}, Software Engineer at Goldman Sachs`}>
            {rendered}
            <span className="term__cursor" aria-hidden="true" />
          </pre>
        </motion.div>
      </div>
    </section>
  );
}
