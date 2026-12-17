import { experiences } from '../data/experience';

export default function Experience() {
  return (
    <section id="experience" className="section--l">
      <div className="container">
        <div className="grid12">
          <div className="head">
            <h2>Professional Journey.</h2>
          </div>
          <p className="aside lead">
            A timeline of my professional career, highlighting key roles and achievements.
          </p>
        </div>

        <div className="rows">
          {experiences.map((exp) => (
            <article key={`${exp.company}-${exp.role}`} className="grid12 rows__item">
              <p className="rows__when mono">{exp.period}</p>
              <div className="rows__who">
                <h3>{exp.company}</h3>
                <p>{exp.role}</p>
              </div>
              <ul className="rows__what">
                {exp.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
