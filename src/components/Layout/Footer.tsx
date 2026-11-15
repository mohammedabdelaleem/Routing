export default function Footer() {
  return (
    <footer style={{
      textAlign: 'center',
      padding: '1.5rem',
      background: '#111827',
      color: '#9ca3af',
    }}>
      © {new Date().getFullYear()} MyRouting — All rights reserved.
    </footer>
  );
}