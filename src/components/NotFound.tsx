import { Link } from 'react-router';

export default function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: '4rem' }}>
      <h1>404</h1>
      <p>Page not found</p>
      <Link to="/">← Back Home</Link>
    </div>
  );
}