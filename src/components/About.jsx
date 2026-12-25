import './About.css';

const skills = [
  'Flutter & Dart',
  'React',
  'TypeScript',
  'JavaScript (ES6+)',
  'Node.js',
  'Express',
  'Firebase',
  'REST APIs',
  'HTML & CSS',
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-index">01</span>
          <h2 className="section-title">About</h2>
        </div>

        <div className="about-grid">
          <div className="about-bio">
            <p>
              I am a full-stack developer focused on building practical cross-platform applications from backend APIs to mobile and web frontends.
            </p>
            <p>
              Most of my work spans Flutter mobile apps, TypeScript and React web interfaces, and Node.js services designed to stay fast, maintainable, and easy to use.
            </p>
          </div>

          <div className="about-skills">
            <h3 className="skills-heading">Technologies</h3>
            <ul className="skills-list">
              {skills.map((skill) => (
                <li key={skill} className="skill-tag">{skill}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
