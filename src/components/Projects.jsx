import { useRef } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { projects } from '../data/portfolio';
import './Projects.css';

function ProjectCard({ project, delay }) {
  const ref = useScrollReveal();
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const r = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    cardRef.current.style.transform = `perspective(600px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) scale(1.01)`;
  };

  const handleMouseLeave = () => {
    cardRef.current.style.transform = '';
  };

  return (
    <div
      className={`project-card reveal${delay !== null ? ` reveal-delay-${delay}` : ''}`}
      ref={(el) => { ref.current = el; cardRef.current = el; }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="project-num">{project.num}</div>

      <h3 className="project-title">{project.title}</h3>

      <p className="project-desc">{project.description}</p>

      <div className="project-tech">
        {project.tech.map(t => (
          <span key={t} className="tech-pill">{t}</span>
        ))}
      </div>

      <div className="project-links">
        <a href={project.link} className="project-link" target="_blank" rel="noreferrer">
          View Project →
        </a>

        {project.github && (
          <a href={project.github} className="project-link secondary" target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  const titleRef = useScrollReveal();

  return (
    <section id="projects">
      <div className="section-label">02 — Selected work</div>

      <h2 className="section-title reveal" ref={titleRef}>
        Projects &<br /><em>Systems</em>
      </h2>

      <div className="projects-grid">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} delay={i % 3} />
        ))}
      </div>
    </section>
  );
}