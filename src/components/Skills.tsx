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

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="grid12">
          <div className="head">
            <h2>Technical Arsenal.</h2>
          </div>
          <p className="aside lead">
            A comprehensive overview of the technologies and tools I use to bring ideas to life.
          </p>
        </div>

        <div className="charset">
          {skillCategories.map((category, idx) => (
            <div key={category.title} className={`charset__cell${idx === 0 ? ' charset__cell--lead' : ''}`}>
              <h3>{category.title}</h3>
              <ul>
                {category.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
