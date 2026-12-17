import Reveal from './Reveal';

const skillCategories = [
  {
    title: 'Languages',
    skills: ['Python', 'Java', 'JavaScript', 'C / C++', 'R', 'HTML / CSS', 'MATLAB', 'Assembly x86', 'QBasic'],
  },
  {
    title: 'Frameworks & Libraries',
    skills: ['React', 'Angular', 'Spring Boot', 'Node.js', 'Express', 'Flask', 'NumPy', 'Pandas'],
  },
  {
    title: 'Databases',
    skills: ['MySQL', 'MongoDB', 'Firebase'],
  },
  {
    title: 'Tools',
    skills: ['Git', 'Docker', 'Figma', 'Tableau', 'AutoCAD', 'LaTeX'],
  },
  {
    title: 'Core CS',
    skills: ['Data Structures', 'Algorithms', 'OOP', 'Multithreading'],
  },
  {
    title: 'Specialties',
    skills: ['Web Dev', 'Data Analysis', 'Automation', 'Performance Optimization'],
  },
];

const rowA = [...skillCategories[0].skills, ...skillCategories[1].skills];
const rowB = skillCategories.slice(2).flatMap((c) => c.skills);

function Marquee({ items, reverse }: { items: string[]; reverse?: boolean }) {
  return (
    <div className={reverse ? 'marquee marquee--rev' : 'marquee'}>
      <div className="marquee__track">
        {items.map((s) => <span key={s}>{s}</span>)}
        {items.map((s) => <span key={`dup-${s}`} aria-hidden="true">{s}</span>)}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal className="head">
          <div>
            <p className="kicker">04 / stack</p>
            <h2>Technical Arsenal.</h2>
          </div>
          <p className="lead">
            A comprehensive overview of the technologies and tools I use to bring ideas to life.
          </p>
        </Reveal>
      </div>

      <div aria-hidden="true">
        <Marquee items={rowA} />
        <Marquee items={rowB} reverse />
      </div>

      <div className="container">
        <div className="skillgrid">
          {skillCategories.map((category, idx) => (
            <Reveal key={category.title} className="skill" delay={(idx % 3) * 0.08}>
              <h3>
                <span className="mono">{String(idx + 1).padStart(2, '0')}</span>
                {category.title}
              </h3>
              <ul className="chips">
                {category.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
