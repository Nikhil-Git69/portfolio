import { GithubLogo, LinkedinLogo } from '@phosphor-icons/react';
import './Contact.css';

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact-box reveal glassmorphism">
        <h2>Let's build something extraordinary.</h2>
        <p>I'm currently available and open to new opportunities.</p>
        <a href="mailto:nikhil.nagarkoti77@gmail.com" className="btn primary">Say Hello</a>
        <div className="social-links">
          <a href="https://github.com/Nikhil-Git69" target="_blank" rel="noreferrer">
            <GithubLogo size={24} aria-hidden="true" />
            <span>GitHub</span>
          </a>
          <a href="https://www.linkedin.com/in/nikhil-nagarkoti-3b85a6366?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noreferrer">
            <LinkedinLogo size={24} aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </section>
  );
}
