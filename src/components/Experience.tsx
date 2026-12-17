import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { experiences } from '../data/experience';
import Reveal from './Reveal';

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <section id="experience" className="section">
      <div className="container">
        <Reveal className="head">
          <div>
            <p className="kicker">03 / experience</p>
            <h2>Professional Journey.</h2>
          </div>
          <p className="lead">
            A timeline of my professional career, highlighting key roles and achievements.
          </p>
        </Reveal>

        <div className="timeline" ref={ref}>
          <div className="timeline__rail" aria-hidden="true">
            <motion.div className="timeline__fill" style={{ scaleY: fill }} />
          </div>
          {experiences.map((exp) => (
            <Reveal as="article" key={`${exp.company}-${exp.role}`} className="job" y={32}>
              <span className="job__node" aria-hidden="true" />
              <p className="job__when mono">{exp.period}</p>
              <div className="job__main">
                <div>
                  <h3>{exp.company}</h3>
                  <p className="job__role">{exp.role}</p>
                </div>
                <ul>
                  {exp.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
