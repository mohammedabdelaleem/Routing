import { Link } from "react-router"
;
import { Posts } from "../../data/posts.ts";
import "./blog.css";

export default function Blog() {
  return (
    <section className="blog">
      <header className="blog__header">
        <h1>Latest Posts</h1>
        <p className="blog__subtitle">
          {Posts.length} articles about React, routing, and beyond.
        </p>
      </header>

      <div className="blog__grid">
        {Posts.map((post) => (
          <Link
            key={post.id}
            to={`/blog/${post.id}`}
            className="card"
          >
            <div className="card__top">
              <span className="card__badge">#{post.id}</span>
              <time className="card__date">
                {post.createdAt.toDateString()}
              </time>
            </div>

            <h2 className="card__title">{post.title}</h2>

            <p className="card__excerpt">
              {post.content.length > 100
                ? `${post.content.slice(0, 100)}…`
                : post.content}
            </p>

            <div className="card__tags">
              {post.tags.map((tag) => (
                <span key={tag} className="card__tag">
                  #{tag}
                </span>
              ))}
            </div>

            <footer className="card__footer">
              <span className="card__author">✍️ {post.author}</span>
              <span className="card__readmore">Read more →</span>
            </footer>
          </Link>
        ))}
      </div>
    </section>
  );
}