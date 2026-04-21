import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { siteConfig } from '../data/portfolio';
import './Contact.css';

export default function Contact() {
  const titleRef = useScrollReveal();
  const introRef = useScrollReveal();
  const formRef = useScrollReveal();

  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [feedback, setFeedback] = useState('');

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) {
      setFeedback('Please fill in all fields.');
      return;
    }
    // REPLACE: Wire to Formspree → fetch('https://formspree.io/f/YOUR_ID', { method:'POST', body: JSON.stringify(form) })
    // Or use EmailJS: emailjs.send('service_id','template_id', form, 'public_key')
    setFeedback("Message sent! I'll get back to you soon.");
    setForm({ name: '', email: '', message: '' });
  };

  const infoItems = [
    { label: 'Email', value: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { label: 'GitHub', value: 'GitHub Profile', href: siteConfig.github },
    { label: 'LinkedIn', value: 'LinkedIn Profile', href: siteConfig.linkedin },
    { label: 'Based in', value: siteConfig.location, href: null },
  ];

  return (
    <section id="contact" className="contact-section">
      <div className="section-label contact-label">06 — Get in touch</div>
      <h2 className="section-title contact-title reveal" ref={titleRef}>
        Let's build<br /><em>something impactful</em>
      </h2>
      <div className="contact-grid">
        <div>
          <p className="contact-intro reveal" ref={introRef}>
           I'm actively seeking software engineering internship opportunities and impactful projects.
If you're building scalable systems or solving real-world problems, I'd love to contribute and collaborate.
            {/* REPLACE with your own availability statement */}
          </p>
          {infoItems.map((item, i) => (
            <div key={item.label} className={`contact-info-item reveal reveal-delay-${i + 1}`}>
              <span className="contact-info-label">{item.label}</span>
              {item.href
                ? <a href={item.href} className="contact-info-value" target="_blank" rel="noreferrer">{item.value}</a>
                : <span className="contact-info-value">{item.value}</span>
              }
            </div>
          ))}
        </div>
        <div className="contact-form reveal reveal-delay-1" ref={formRef}>
          <div className="form-field">
            <label className="form-label" htmlFor="name">Your name</label>
            <input
              id="name" name="name" className="form-input" type="text"
              placeholder="Jane Doe" value={form.name} onChange={handleChange}
            />
          </div>
          <div className="form-field">
            <label className="form-label" htmlFor="email">Email address</label>
            <input
              id="email" name="email" className="form-input" type="email"
              placeholder="jane@company.com" value={form.email} onChange={handleChange}
            />
          </div>
          <div className="form-field">
            <label className="form-label" htmlFor="message">Message</label>
            <textarea
              id="message" name="message" className="form-textarea" rows={5}
              placeholder="Tell me about your project…" value={form.message} onChange={handleChange}
            />
          </div>
          <button className="btn-submit" onClick={handleSubmit}>
            Send message →
          </button>
          {feedback && <p className="form-feedback">{feedback}</p>}
        </div>
      </div>
    </section>
  );
}
