import { GithubLogo, ArrowUpRight } from '@phosphor-icons/react';
import './Projects.css';

const projects = [
  {
    id: 1,
    index: '01',
    title: 'AutoFlow Ecosystem',
    status: 'Live',
    description:
      'A full-stack ecosystem combining a Flutter mobile app, a TypeScript web app, and a Node.js backend built for real-time synchronization.',
    techStack: ['Dart', 'Flutter', 'TypeScript', 'Node.js'],
    githubLink: 'https://github.com/Nikhil-Git69/auto_flow_app',
    liveLink: 'https://autoflowwebappvercel.vercel.app',
    image: '/autoflow.png',
    imageAlt: 'AutoFlow Ecosystem web application interface',
  },
  {
    id: 2,
    index: '02',
    title: 'QuickServe',
    status: 'In Progress',
    description:
      'A full-stack service application powered by a Node.js and Express REST API with a React frontend currently under active development.',
    techStack: ['JavaScript', 'React', 'Node.js', 'Express'],
    githubLink: 'https://github.com/Nikhil-Git69/quickserve_backend',
    liveLink: null,
    image: null,
  },
  {
    id: 3,
    index: '03',
    title: 'Project Sathi',
    status: 'Mobile App',
    description:
      'A connectivity and utility mobile application built with Dart, Flutter, and Firebase with an emphasis on fast, straightforward navigation.',
    techStack: ['Dart', 'Flutter', 'Firebase'],
    githubLink: 'https://github.com/Nikhil-Git69/project_sathi',
    liveLink: null,
    image: null,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-index">02</span>
          <h2 className="section-title">Selected Work</h2>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article key={project.id} className="project-card">
              {project.image ? (
                <div className="project-media">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              ) : (
                <div className="project-media project-media-placeholder" aria-hidden="true">
                  <span className="placeholder-index">{project.index}</span>
                  <span className="placeholder-label">{project.techStack.join(' / ')}</span>
                </div>
              )}

              <div className="project-info">
                <div className="project-top">
                  <h3>{project.title}</h3>
                  <span className="project-status">{project.status}</span>
                </div>
                <p>{project.description}</p>

                <ul className="tech-stack">
                  {project.techStack.map((tech) => (
                    <li key={tech} className="tech-badge">{tech}</li>
                  ))}
                </ul>

                <div className="project-actions">
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                    aria-label={`View ${project.title} source code on GitHub`}
                  >
                    <GithubLogo size={18} aria-hidden="true" />
                    <span>Source</span>
                  </a>
                  {project.liveLink && (
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link project-link-live"
                      aria-label={`Open ${project.title} live site`}
                    >
                      <span>Live Site</span>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
