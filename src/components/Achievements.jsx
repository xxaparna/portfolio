import { useScrollReveal } from '../hooks/useScrollReveal';
import { achievements } from '../data/portfolio';
import './Achievements.css';

function AchievementItem({ item, delay }) {
  const ref = useScrollReveal();
  return (
    <div className={`achievement-item reveal${delay ? ` reveal-delay-${delay}` : ''}`} ref={ref}>
      <div className="achievement-year">{item.year}</div>
      <div className="achievement-title">{item.title}</div>
      <div className="achievement-badge">{item.badge}</div>
    </div>
  );
}

export default function Achievements() {
  const titleRef = useScrollReveal();
  return (
    <section id="achievements">
      <div className="section-label">03 — Recognition</div>
      <h2 className="section-title reveal" ref={titleRef}>
       Achievements &<br /><em>Technical Impact</em>
      </h2>
      <div className="achievements-list">
        {achievements.map((a, i) => (
          <AchievementItem key={i} item={a} delay={i > 0 ? i : null} />
        ))}
      </div>
    </section>
  );
}
