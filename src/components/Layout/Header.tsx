import { NavLink } from 'react-router';
import './Header.css';

export default function Header() {
  return (
    <header className="header">
      <div className="logo">
        <NavLink to="/">MyApp</NavLink>
      </div>

      <nav className="nav">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <NavLink to="/blog">Blog</NavLink>
      </nav>
    </header>
  );
}