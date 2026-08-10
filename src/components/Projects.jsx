import { ArrowRight, GithubLogo, Link as LinkIcon } from '@phosphor-icons/react';
import './Projects.css';

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "AutoFlow Ecosystem",
      description: "A comprehensive full-stack ecosystem consisting of a Flutter mobile app, a TypeScript web app, and a robust Node/TS backend. Designed for seamless synchronization and user flow.",
      techStack: ["Dart", "Flutter", "TypeScript", "Node.js"],
      githubLink: "https://github.com/Nikhil-Git69/auto_flow_app",
      liveLink: "https://autoflowwebappvercel.vercel.app",
      image: "/autoflow.png",
      scrollable: true
    },
    {
      id: 2,
      title: "QuickServe (In Progress)",
      description: "A fast and responsive full-stack application. The backend is built with JavaScript/Node, and the frontend is currently under active development.",
      techStack: ["JavaScript", "React", "Node.js", "Express"],
      githubLink: "https://github.com/Nikhil-Git69/quickserve_backend",
      liveLink: "#",
      gradient: "linear-gradient(45deg, #1f1c2c, #928dab)"
    },
    {
      id: 3,
      title: "Project Sathi",
      description: "A connectivity and utility mobile application built with Dart and Flutter. Focuses on intuitive UI and smooth user experience.",
      techStack: ["Dart", "Flutter", "Firebase"],
      githubLink: "https://github.com/Nikhil-Git69/project_sathi",
      liveLink: "#",
      gradient: "linear-gradient(45deg, #0f2027, #203a43, #2c5364)"
    }
  ];

  return (
    <section id="projects" className="projects">
      <h2 className="section-title reveal">Selected Works</h2>
      <div className="projects-grid">
        {projects.map((project) => (
          <article key={project.id} className="project-card reveal">
            <div 
              className={`project-image ${project.scrollable ? 'scrollable-image' : ''}`}
              style={{ backgroundImage: project.image ? `url(${project.image})` : project.gradient }}
            ></div>
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              
              <div className="tech-stack">
                {project.techStack.map((tech, index) => (
                  <span key={index} className="tech-badge">{tech}</span>
                ))}
              </div>

              <div className="project-actions">
                <a href={project.githubLink} target="_blank" rel="noreferrer" className="project-link" aria-label="GitHub Repository">
                  <GithubLogo size={24} /> <span>Code</span>
                </a>
                {project.liveLink !== "#" && (
                  <a href={project.liveLink} target="_blank" rel="noreferrer" className="project-link" aria-label="Live Demo">
                    <LinkIcon size={24} /> <span>Live Preview</span>
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
