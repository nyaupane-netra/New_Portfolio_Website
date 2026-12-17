import { projects } from '../data/projects';
import { site } from '../data/site';

export default function About() {
  const yearsCoding = Math.max(1, new Date().getFullYear() - site.codingSince);

  const stats = [
    { value: String(projects.length), label: 'Featured Projects' },
    { value: `${yearsCoding}+`, label: 'Years Coding' },
    { value: site.gpa, label: 'GPA (B.S. Computer Science)' },
    { value: 'Fisk', label: 'University' },
  ];

  return (
    <section id="about" className="band section">
      <div className="container">
        <div className="grid12">
          <h2 className="statement">
            Passionate about learning and creating innovative solutions.
          </h2>
        </div>

        <div className="grid12 about__text">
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
        </div>

        <dl className="figures">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dd>{stat.value}</dd>
              <dt className="label">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
