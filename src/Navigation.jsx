import { useEffect, useRef, useState } from 'react';
import { ThemeToggle } from './theme.jsx';

const links = [
  { page: 'home', href: '/', label: 'Home' },
  { page: 'projects', href: '/projects.html', label: 'Projects' },
  { page: 'about', href: '/about.html', label: 'About' },
  { page: 'certifications', href: '/certifications.html', label: 'Credentials' },
  { page: 'contact', href: '/contact.html', label: 'Contact' },
];

export default function Navigation({ page }) {
  const currentPage = ['works', 'video'].includes(page) ? 'projects' : page;
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;
    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  return (
    <header className="topbar">
      <nav className="nav wrap" aria-label="Main navigation">
        <a className="brand" href="/" aria-label="IT'sev home">
          <img src="/assets/brand/vesti-monogram.png" alt="" />
          <span>IT'sev</span>
        </a>
        <button
          ref={menuButtonRef}
          className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="menu-toggle-icon" aria-hidden="true"><span /><span /><span /></span>
          <span>{menuOpen ? 'Close' : 'Menu'}</span>
        </button>
        <div className={`navlinks${menuOpen ? ' is-open' : ''}`} id="primary-navigation">
          {links.map((link) => <a key={link.page} href={link.href} aria-current={currentPage === link.page ? 'page' : undefined} onClick={() => setMenuOpen(false)}>{link.label}</a>)}
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
