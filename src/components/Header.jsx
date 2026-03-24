import { Link } from 'react-router-dom';
import '../styles/Header.css';

export default function Header() {
  return (
    <header className="header">
      <nav className="navbar">
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/media">Media</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </nav>
      
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Découvrez les meilleurs contenus en streaming</h1>
          <p className="hero-subtitle">Explorez notre sélection exclusive de films et séries populaires</p>
          <Link to="/media" className="cta-button">Parcourir le contenu</Link>
        </div>
      </section>
    </header>
  );
}
