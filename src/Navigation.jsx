import { ThemeToggle } from './theme.jsx';

const links = [
  { page: 'home', href: '/', label: 'Home' },
  { page: 'portfolio', href: '/projects.html', label: 'Portfolio' },
  { page: 'photography', href: '/photography.html', label: 'Photography' },
  { page: 'about', href: '/about.html', label: 'About' },
  { page: 'certifications', href: '/certifications.html', label: 'Credentials' },
  { page: 'contact', href: '/contact.html', label: 'Contact' },
];

export default function Navigation({ page }) {
  const currentPage = ['projects', 'works', 'video'].includes(page) ? 'portfolio' : page;
  return (
    <header className="topbar">
      <nav className="nav wrap" aria-label="Main navigation">
        <a className="brand" href="/" aria-label="Vesti Mercado home">
          <img src="/assets/brand/vesti-monogram.png" alt="" />
          <span>Vesti Mercado</span>
        </a>
        <div className="navlinks">
          {links.map((link) => <a key={link.page} href={link.href} aria-current={currentPage === link.page ? 'page' : undefined}>{link.label}</a>)}
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
