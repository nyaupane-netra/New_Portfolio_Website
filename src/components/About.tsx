import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import { animate, useInView, useReducedMotion } from 'motion/react';
import { projects } from '../data/projects';
import { site } from '../data/site';
import Reveal from './Reveal';

/** Counts a number up from zero when it scrolls into view; text values show as they are. */
function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref as RefObject<HTMLElement>, { once: true, margin: '0px 0px -10% 0px' });
  const still = useReducedMotion();
  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  const [shown, setShown] = useState(match && !still ? `0${match[2]}` : value);

  useEffect(() => {
    if (!match || still || !inView) return;
    const target = parseFloat(match[1]);
    const decimals = (match[1].split('.')[1] || '').length;
    const suffix = match[2];
    const controls = animate(0, target, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setShown(`${v.toFixed(decimals)}${suffix}`),
    });
    return () => controls.stop();
  }, [inView, still, value]); // eslint-disable-line react-hooks/exhaustive-deps

  return <dd ref={ref as RefObject<HTMLElement>} aria-label={value}>{shown}</dd>;
}

export default function About() {
  const yearsCoding = Math.max(1, new Date().getFullYear() - site.codingSince);

  const stats = [
    { value: String(projects.length), label: 'Featured Projects' },
    { value: `${yearsCoding}+`, label: 'Years Coding' },
    { value: site.gpa, label: 'GPA (B.S. Computer Science)' },
    { value: 'Fisk', label: 'University' },
  ];

  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="about__grid">
          <Reveal>
            <p className="kicker" style={{ marginBottom: 16 }}>02 / about</p>
            <h2>Passionate about learning and creating innovative solutions.</h2>
          </Reveal>
          <Reveal className="about__text" delay={0.1}>
            <p>
              Hello, I am Netra Nyaupane. I graduated from Fisk University with a B.S. in Computer Science in
              May 2026 and now work as a Software Engineer at Goldman Sachs. I’m not only passionate about
              learning but also driven to create innovative software solutions.
            </p>
            <p>
              Proficient in Python, Java, and web development, I’ve built everything from full-stack research tools
              to real-time chat apps. Along the way I’ve worked on NSF-supported research, NASA’s student rocket
              competition, and mentoring and teaching programs that sharpened my communication and leadership skills.
            </p>
          </Reveal>
        </div>

        <Reveal>
          <dl className="stats">
            {stats.map((stat) => (
              <div key={stat.label}>
                <CountUp value={stat.value} />
                <dt>{stat.label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
