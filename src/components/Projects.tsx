import type { MouseEvent } from 'react';
import { projects } from '../data/projects';
import Reveal from './Reveal';

function track(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - r.left}px`);
  el.style.setProperty('--my', `${e.clientY - r.top}px`);
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal className="head">
          <div>
            <p className="kicker">01 / work</p>
            <h2>Featured Projects.</h2>
          </div>
          <p className="lead">
            A selection of my recent work, ranging from complex web applications to experimental software.
          </p>
        </Reveal>

        <div className="cards">
          {projects.map((project, idx) => (
            <Reveal as="article" key={project.title} delay={(idx % 3) * 0.08} onMouseMove={track} className={idx === 0 ? 'card card--lead' : 'card'}>
                <div className="card__top">
                  <span className="mono">{String(idx + 1).padStart(2, '0')}</span>
                  <project.icon size={20} aria-hidden="true" />
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className="chips" aria-label="Built with">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <div className="card__links">
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer" className="link">
                      Live Demo
                    </a>
                  )}
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noreferrer" className="link">
                      GitHub
                    </a>
                  )}
                </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
