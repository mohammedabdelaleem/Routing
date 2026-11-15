import { Link, useLocation, useNavigate } from "react-router";

type ProfileState = {
  appname?: string;
  message?: string;
  user?: string;
};

export default function Profile() {
  const navigate = useNavigate();
  const location = useLocation();

  // Read state passed from ContactUs via navigate("/profile", { state: {...} })
  const { appname, message, user } = (location.state ?? {}) as ProfileState;

  // If someone visits /profile directly (typed URL / refresh),
  // location.state will be null — handle that gracefully
  const cameFromContact = Boolean(message);

  return (
    <section>
      <h1>Profile</h1>

      {cameFromContact ? (
        <>
          <p>👋 Hello {user || "friend"}!</p>
          <p>
            <strong>appname:</strong> {appname}
          </p>
          <p>
            <strong>message:</strong> {message}
          </p>
        </>
      ) : (
        <p style={{ color: "#f59e0b" }}>
          ⚠️ No data received. You probably opened this page directly —{" "}
          <Link to="/contact">go to Contact Us</Link> first.
        </p>
      )}

      <div style={{ marginTop: "1.5rem", display: "flex", gap: "1rem" }}>
        <button onClick={() => navigate(-1)}>← Back</button>
        <Link to="/">Home</Link>
      </div>
    </section>
  );
}