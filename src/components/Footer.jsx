import { siteConfig } from '../data/portfolio';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer-copy">
        © {new Date().getFullYear()} {siteConfig.name}. Crafted with precision.
      </p>
      <div className="footer-socials">
        <a href={siteConfig.github} target="_blank" rel="noreferrer">GitHub</a>
        <a href={siteConfig.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href={siteConfig.twitter} target="_blank" rel="noreferrer">Twitter</a>
      </div>
    </footer>
  );
}
