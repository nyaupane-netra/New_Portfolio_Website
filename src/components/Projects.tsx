import { projects } from '../data/projects';
import Reveal from './Reveal';

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal className="head">
          <div>
            <h2>Featured Projects.</h2>
          </div>
          <p className="lead">
            A selection of my recent work, ranging from complex web applications to experimental software.
          </p>
        </Reveal>

        <div className="cards">
          {projects.map((project, idx) => (
            <Reveal as="article" key={project.title} className={idx === 0 ? 'card card--lead' : 'card'}>
                <project.icon size={22} aria-hidden="true" className="card__icon" />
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
