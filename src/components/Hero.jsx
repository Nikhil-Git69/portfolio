import { Code } from '@phosphor-icons/react';
import './Hero.css';

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-content reveal">
        <p className="greeting">Hi, I'm</p>
        <h1 className="glitch" style={{ marginBottom: '0.5rem' }}>Nikhil Nagarkoti</h1>
        <h2 style={{ fontSize: '2.5rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', fontWeight: '800', lineHeight: '1.1' }}>Full Stack Developer.</h2>
        <p className="subtitle">I build Flutter mobile apps, React interfaces, and Node.js APIs.</p>
        <div className="hero-actions">
          <a href="#projects" className="btn primary">View Work</a>
          <a href="#contact" className="btn secondary">Get in Touch</a>
        </div>
      </div>
      <div className="hero-graphic reveal">
        <div className="glass-orb orb-1"></div>
        <div className="glass-orb orb-2"></div>
        <div className="glass-card">
          <Code size={48} weight="regular" />
          <span>Clean Code</span>
        </div>
      </div>
    </section>
  );
}
