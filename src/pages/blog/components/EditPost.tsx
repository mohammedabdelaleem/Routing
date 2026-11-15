import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router";
import { getPostById } from "../../../data/posts";

export default function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();

  const post = getPostById(Number(id));

  // Initialize form from the target post
  const [form, setForm] = useState({
    title: post?.title ?? "",
    content: post?.content ?? "",
    author: post?.author ?? "",
    tags: post?.tags.join(", ") ?? "",
  });

  // Guard: no post with that ID
  if (!post) {
    return (
      <div style={{ padding: "2rem" }}>
        <h1>Post not found ❌</h1>
        <p>No post exists with id <strong>{id}</strong>.</p>
        <Link to="/posts">← Back to posts</Link>
      </div>
    );
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value })); // super : computed property names in object literals
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Updated post:", { ...post, ...form });

    // NOTE: with static data this won't persist — see the note below.
    // With context/localStorage you'd call updatePost(post.id, form) here.

    navigate(`/blog/${post.id}`);
  };

  return (
    <section style={{ maxWidth: 720, margin: "0 auto", padding: "2rem 1rem" }}>
      <Link to={`/blog/${post.id}`}>← Back to post</Link>
      <h1>Edit Post #{post.id}</h1>

      <form
        onSubmit={handleSubmit}
        style={{ display: "grid", gap: "1rem", marginTop: "1.5rem" }}
      >
        <label style={{ display: "grid", gap: "0.35rem" }}>
          <span>Title</span>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            required
          />
        </label>

        <label style={{ display: "grid", gap: "0.35rem" }}>
          <span>Author</span>
          <input
            name="author"
            value={form.author}
            onChange={handleChange}
            required
          />
        </label>

        <label style={{ display: "grid", gap: "0.35rem" }}>
          <span>Tags (comma separated)</span>
          <input
            name="tags"
            value={form.tags}
            onChange={handleChange}
            placeholder="react, routing"
          />
        </label>

        <label style={{ display: "grid", gap: "0.35rem" }}>
          <span>Content</span>
          <textarea
            name="content"
            value={form.content}
            onChange={handleChange}
            rows={8}
            required
          />
        </label>

        <div style={{ display: "flex", gap: "0.75rem", justifyContent: "flex-end" }}>
          <button type="button" onClick={() => navigate(-1)}>
            Cancel
          </button>
          <button type="submit">Save Changes</button>
        </div>
      </form>
    </section>
  );
}