import { projects } from '../data/projects';

export default function Projects() {
  return (
    <section id="projects" className="section--s">
      <div className="container">
        <div className="grid12">
          <div className="head">
            <h2>Featured Projects.</h2>
          </div>
          <p className="aside lead">
            A selection of my recent work, ranging from complex web applications to experimental software.
          </p>
        </div>

        <ol className="index">
          {projects.map((project, idx) => (
            <li key={project.title} className={`grid12 index__row${idx === 0 ? ' index__row--lead' : ''}`}>
              <h3>{project.title}</h3>
              <p className="index__desc">{project.description}</p>
              <div className="index__meta">
                <p className="index__stack">{project.tags.join(', ')}</p>
                <div className="index__links">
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
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
