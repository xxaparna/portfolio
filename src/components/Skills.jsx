import { useScrollReveal } from '../hooks/useScrollReveal';
import { skillGroups } from '../data/portfolio';
import './Skills.css';

function SkillGroup({ group, delay }) {
  const ref = useScrollReveal();
  return (
    <div className={`skill-group reveal${delay ? ` reveal-delay-${delay}` : ''}`} ref={ref}>
      <div className="skill-group-title">{group.category}</div>
      {group.items.map(item => (
        <div key={item.name} className="skill-item">
          {item.name}
          <div className={`skill-dot${item.active ? ' active' : ''}`} />
        </div>
      ))}
    </div>
  );
}

export default function Skills() {
  const titleRef = useScrollReveal();
  return (
    <section id="skills">
      <div className="section-label">04 — Expertise</div>
      <h2 className="section-title reveal" ref={titleRef}>
        What I<br /><em>know well</em>
      </h2>
      <div className="skills-section-grid">
        {skillGroups.map((g, i) => (
          <SkillGroup key={g.category} group={g} delay={i > 0 ? i : null} />
        ))}
      </div>
    </section>
  );
}
