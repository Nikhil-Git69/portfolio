import { EnvelopeSimple, GithubLogo, LinkedinLogo } from '@phosphor-icons/react';
import './Contact.css';

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-index">04</span>
          <h2 className="section-title">Contact</h2>
        </div>

        <div className="contact-panel">
          <div className="contact-copy">
            <h3>Get in touch</h3>
            <p>
              I am currently open to full-stack, mobile, and frontend roles or freelance projects. Feel free to reach out directly by email.
            </p>
            <a href="mailto:nikhil.nagarkoti77@gmail.com" className="btn primary contact-email">
              <EnvelopeSimple size={18} aria-hidden="true" />
              <span>nikhil.nagarkoti77@gmail.com</span>
            </a>
          </div>

          <div className="contact-links">
            <span className="contact-links-label">Profiles</span>
            <div className="social-links">
              <a
                href="https://github.com/Nikhil-Git69"
                target="_blank"
                rel="noopener noreferrer"
              >
                <GithubLogo size={20} aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/nikhil-nagarkoti-3b85a6366"
                target="_blank"
                rel="noopener noreferrer"
              >
                <LinkedinLogo size={20} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
