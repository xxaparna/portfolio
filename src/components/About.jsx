import { useScrollReveal } from '../hooks/useScrollReveal';
import { siteConfig, aboutBio, skills } from '../data/portfolio';
import './About.css';

export default function About() {
  const r1 = useScrollReveal();
  const r2 = useScrollReveal();
  const r3 = useScrollReveal();
  const r4 = useScrollReveal();
  const r5 = useScrollReveal();

  return (
    <section id="about">
      <div className="section-label">01 — About me</div>
      <div className="about-grid">
        <div className="about-photo-wrap reveal" ref={r1}>
          <img 
  src="/profile.jpeg" 
  alt={siteConfig.name} 
  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
/>
        </div>
        <div>
          <p className="about-bio reveal" ref={r2}>
            {aboutBio.short}
          </p>
          <p className="about-detail reveal reveal-delay-1" ref={r3}>
            {aboutBio.long}
          </p>
          <p className="about-highlight reveal reveal-delay-2">
  Focused on backend systems, distributed architectures, and real-world problem solving.
</p>
          <div className="skills-cloud reveal reveal-delay-2" ref={r4}>
            {skills.map(s => (
              <span key={s} className="skill-tag">{s}</span>
            ))}
          </div>
          <div className="reveal reveal-delay-3" ref={r5}>
            <a href={siteConfig.resumeUrl} className="btn-ghost" target="_blank" rel="noreferrer">
              View Resume →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
