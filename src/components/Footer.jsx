import { Link } from 'react-router-dom';
import '../styles/Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h2>Seeflix</h2>
          <p>© 2025 Seeflix. All rights reserved.</p>
        </div>
        <nav className="footer-nav">
          <Link to="/">Home</Link>
          <Link to="/media">Media</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </div>
    </footer>
  );
}
