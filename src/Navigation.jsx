import { ThemeToggle } from './theme.jsx';

const links = [
  { page: 'home', href: '/', label: 'Home' },
  { page: 'about', href: '/about.html', label: 'About' },
  { page: 'projects', href: '/projects.html', label: 'Projects' },
  { page: 'works', href: '/works.html', label: 'Works & Edits' },
  { page: 'video', href: '/video.html', label: 'Video' },
  { page: 'certifications', href: '/certifications.html', label: 'Credentials' },
  { page: 'contact', href: '/contact.html', label: 'Contact' },
  { page: 'photography', href: '/photography.html', label: 'Photography' },
];

export default function Navigation({ page }) {
  return (
    <header className="topbar">
      <nav className="nav wrap" aria-label="Main navigation">
        <a className="brand" href="/">VM<span aria-hidden="true">.</span><span className="sr-only"> Vesti Mercado</span></a>
        <div className="navlinks">
          {links.map((link) => <a key={link.page} href={link.href} aria-current={page === link.page ? 'page' : undefined}>{link.label}</a>)}
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
