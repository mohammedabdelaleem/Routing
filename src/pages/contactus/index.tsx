import { useEffect, useState } from "react";
import { useNavigate } from "react-router"; // ⚠️ "react-router-dom", not "react-router"

type Props = {
  appname: string;
};

export default function ContactUs({ appname }: Props) {
  const navigate = useNavigate();                                 // ✅ top level

  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);              // ✅ trigger redirect via effect

  // ✅ Redirect AFTER submit, safely, at top level
  useEffect(() => {
    if (!submitted) return;

    const timeout = setTimeout(() => {
      navigate("/profile", {
        state: {
          appname: "My Routing From ContactUs",
          message: "This is a message from ContactUs page",
          user: formData.name,
        },
      });
    }, 3000);

    return () => clearTimeout(timeout);
  }, [submitted, navigate, formData.name]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();                                    // ✅ stop reload first
    console.log("Submitting:", formData);
    // setFormData({ name: "", email: "", message: "" });      // ✅ correct reset
    setSubmitted(true);                                    // ✅ kick off redirect
  };

  return (
    <section>
      <h1>Contact Us : {appname}</h1>

      {submitted && (
        <p style={{ color: "#38bdf8" }}>
          ✅ Submitted! Redirecting to your profile in 3s…
        </p>
      )}

      <form
        style={{ display: "grid", gap: "0.75rem", maxWidth: 400 }}
        onSubmit={handleSubmit}
      >
        <input
          name="name"
          placeholder="Your name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          name="email"
          type="email"
          placeholder="Your email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <textarea
          name="message"
          placeholder="Message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          required
        />
        <button type="submit">Send</button>
      </form>
    </section>
  );
}