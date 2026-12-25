import { ArrowUpRight } from '@phosphor-icons/react';
import './Hero.css';

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="hero-status">
            <span className="status-dot" aria-hidden="true"></span>
            Available for opportunities
          </p>
          <h1 className="hero-name">Nikhil Nagarkoti</h1>
          <p className="hero-role">Full Stack Developer</p>
          <p className="hero-summary">
            I build Flutter mobile apps, React web interfaces, and Node.js APIs with a focus on clean architecture and reliable performance.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn primary">
              View Work
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a href="#contact" className="btn secondary">Get in Touch</a>
          </div>
        </div>

        <aside className="hero-meta" aria-label="Developer overview">
          <div className="meta-row">
            <span className="meta-label">Role</span>
            <span className="meta-value">Full Stack Developer</span>
          </div>
          <div className="meta-row">
            <span className="meta-label">Primary Stack</span>
            <span className="meta-value">Flutter · React · Node.js</span>
          </div>
          <div className="meta-row">
            <span className="meta-label">Languages</span>
            <span className="meta-value">TypeScript · JavaScript · Dart</span>
          </div>
          <div className="meta-row">
            <span className="meta-label">Status</span>
            <span className="meta-value">Open to work</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
