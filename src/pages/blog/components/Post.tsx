import { Link, useParams, useSearchParams } from "react-router";
import {  getPostById  } from "../../../data/posts.ts";
import "./PostDetail.css";

export default function PostDetail() {
  const { id } = useParams(); 
  const [searchParams] = useSearchParams();
  const showPostDate = searchParams.get("showPostDate") === "true";
 
const post = getPostById(Number(id));

  if (!post) {
    return (
      <div className="post-detail">
        <h1>Post not found ❌</h1>
        <Link to="/blog">← Back to all posts</Link>
      </div>
    );

  }
  
  return (
    <article className="post-detail">
      <Link to="/blog" className="post-detail__back">
        ← Back to blog
      </Link>

      <header className="post-detail__header">
        <h1>{post.title}</h1>
        <div className="post-detail__meta">
          <span>✍️ {post.author}</span>
          <span>·</span>
          {showPostDate && (
            <time>{post.createdAt.toDateString()}</time>
          )}
        </div>
        <div className="post-detail__tags">
          {post.tags.map((t) => (
            <span key={t} className="card__tag">#{t}</span>
          ))}
        </div>
      </header>

      <p className="post-detail__body">{post.content}</p>
      <Link to={`/blog/${post.id}/edit`} className="btn btn-success">
        Edit
      </Link>
    </article>
  );
}