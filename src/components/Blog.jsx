import { useScrollReveal } from '../hooks/useScrollReveal';
import { blogPosts } from '../data/portfolio';
import './Blog.css';

function BlogCard({ post, delay }) {
  const ref = useScrollReveal();
  return (
    <a
      href={post.link}
      className={`blog-card reveal${delay ? ` reveal-delay-${delay}` : ''}`}
      ref={ref}
      target="_blank"
      rel="noreferrer"
    >
      <span className="blog-tag">{post.tag}</span>
      <div className="blog-date">{post.date}</div>
      <h3 className="blog-title">{post.title}</h3>
      <p className="blog-excerpt">{post.excerpt}</p>
      <div className="blog-read-more">Read article</div>
    </a>
  );
}

export default function Blog() {
  const titleRef = useScrollReveal();
  return (
    <section id="blog">
      <div className="section-label">05 — Technical Writing</div>
      <h2 className="section-title reveal" ref={titleRef}>
        Technical &amp;<br /><em>Insights</em>
      </h2>
      <div className="blog-grid">
        {blogPosts.map((post, i) => (
          <BlogCard key={post.id} post={post} delay={i > 0 ? i : null} />
        ))}
      </div>
    </section>
  );
}
