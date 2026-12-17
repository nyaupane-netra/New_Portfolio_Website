import { useEffect, useMemo, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { site } from '../data/site';
import NetworkCanvas from './NetworkCanvas';

type Seg = { t: string; c?: 'p' | 'k' | 's' };

const lines: Seg[][] = [
  [{ t: '$ ', c: 'p' }, { t: 'cat profile.json' }],
  [{ t: '{' }],
  [{ t: '  "school": ', c: 'k' }, { t: '"Fisk University, B.S. Computer Science"', c: 's' }, { t: ',' }],
  [{ t: '  "location": ', c: 'k' }, { t: `"${site.location}"`, c: 's' }, { t: ',' }],
  [{ t: '  "stack": ', c: 'k' }, { t: '["Python", "Java", "React", "Spring Boot"]', c: 's' }, { t: ',' }],
  [{ t: '  "open_to": ', c: 'k' }, { t: '"new projects and ideas"', c: 's' }],
  [{ t: '}' }],
];

const total = lines.reduce((n, l) => n + l.reduce((m, s) => m + s.t.length, 0) + 1, 0);

/** Types the profile out once. The full text is always in the DOM for screen readers and no-script readers. */
function useTyped(still: boolean) {
  const [count, setCount] = useState(total);
  useEffect(() => {
    if (still) return;
    setCount(0);
    let i = 0;
    const id = window.setInterval(() => {
      i += 2;
      setCount(Math.min(i, total));
      if (i >= total) window.clearInterval(id);
    }, 24);
    return () => window.clearInterval(id);
  }, [still]);
  return count;
}

export default function Hero() {
  const still = !!useReducedMotion();
  const count = useTyped(still);

  const rendered = useMemo(() => {
    let left = count;
    return lines.map((line, li) => {
      const segs = line.map((s, si) => {
        const text = left > 0 ? s.t.slice(0, left) : '';
        left -= s.t.length;
        return <span key={si} className={s.c}>{text}</span>;
      });
      const showBreak = left > 0;
      left -= 1;
      return <span key={li}>{segs}{showBreak && '\n'}</span>;
    });
  }, [count]);

  return (
    <section className="hero" aria-labelledby="hero-name">
      <NetworkCanvas className="hero__bg" />
      <div className="hero__fade" aria-hidden="true" />

      <div className="container hero__grid">
        <div>
          <h1 id="hero-name" className="enter">{site.name}</h1>
          <p className="lead enter enter--2">
            Software engineer at Goldman Sachs, building with Python, Java and the web.
          </p>
          <div className="actions enter enter--3">
            <a href="#projects" className="btn">View Projects</a>
            <a href="#resume" className="btn btn--ghost">Resume</a>
          </div>
        </div>

        <pre className="code enter--tilt" aria-label="Profile: Fisk University, B.S. Computer Science; Nashville, TN; Python, Java, React, Spring Boot; open to new projects and ideas.">
          <span aria-hidden="true">{rendered}</span>
          <span className="code__cursor" aria-hidden="true" />
        </pre>
      </div>
    </section>
  );
}
