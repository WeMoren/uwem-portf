import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import './Navbar.css';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

const Navbar = ({ isProjectPage = false }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  const getHref = (href) => isProjectPage ? `/${href}` : href;

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <a className="navbar-brand" href={getHref('#home')} onClick={closeMenu}>
          Uwem Umoren<span>.</span>
        </a>

        <button
          className="navbar-menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div
          id="primary-navigation"
          className={`navbar-content ${menuOpen ? 'is-open' : ''}`}
        >
          <ul className="navbar-links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={getHref(link.href)} onClick={closeMenu}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a className="navbar-cta" href={getHref('#contact')} onClick={closeMenu}>
            Let's Talk <ArrowUpRight size={17} />
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
