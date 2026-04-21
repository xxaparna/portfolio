import { useTypewriter } from '../hooks/useTypewriter';
import { siteConfig, typewriterRoles } from '../data/portfolio';
import './Hero.css';

export default function Hero() {
  const typed = useTypewriter(typewriterRoles);
  const [first, ...rest] = siteConfig.name.split(' ');

  return (
    <section id="hero" className="hero">
      
      {/* Background Text */}
      <div className="hero-bg-text">DEV</div>

      {/* Status */}
      <div className="hero-eyebrow">{siteConfig.status}</div>

      {/* Main Heading */}
      <h1 className="hero-name">
  Hi, I'm {siteConfig.name}
</h1>

      {/* Role + Tagline */}
      <div className="hero-bottom">
        <p className="hero-tagline reveal reveal-delay-1">
          <span className="typewriter">
            {typed}
            <span className="cursor-blink">|</span>
          </span>
          <br />
          {siteConfig.tagline}
        </p>

        {/* CTA */}
        <div className="hero-cta reveal reveal-delay-2">
          <a href="#projects" className="btn-primary">View Projects ↓</a>
          <a href="#contact" className="btn-ghost">Contact Me</a>
        </div>
      </div>

    </section>
  );
}