import './About.css';

export default function About() {
  return (
    <section id="about" className="about">
      <h2 className="section-title reveal">About Me</h2>
      <div className="about-container reveal">
        <div className="about-text">
          <p>
            I specialize in crafting digital experiences that are not only functional but visually captivating. My approach bridges the gap between design and engineering.
          </p>
          <div className="skills">
            <span className="skill-tag">React</span>
            <span className="skill-tag">CSS3 / Animations</span>
            <span className="skill-tag">JavaScript (ES6+)</span>
            <span className="skill-tag">UI / UX Design</span>
          </div>
        </div>
      </div>
    </section>
  );
}
