import { useEffect, useMemo, useState } from 'react';
import LiquidEther from './components/LiquidEther.jsx';
import Masonry from './components/Masonry.jsx';
import AccordionGallery from './components/AccordionGallery.jsx';
import { useTheme } from './theme.jsx';
import Navigation from './Navigation.jsx';

const email = 'vmercado04052004@gmail.com';
const socialLinks = [
  { name: 'Facebook', short: 'f', href: 'https://www.facebook.com/gielosahm/' },
  { name: 'Instagram', short: '◎', href: 'https://www.instagram.com/prodbygelo_/' },
  { name: 'LinkedIn', short: 'in', href: 'https://www.linkedin.com/in/vesti-mercado-564a59411/' },
];
const skillGroups = [
  { title: 'Programming Languages', icon: '</>', items: ['HTML', 'CSS', 'JavaScript', 'PHP', 'React', 'Java', 'C#', 'C'] },
  { title: 'Frameworks & Tech', icon: '▣', items: ['React Native', 'Tailwind CSS', 'PhpMyAdmin', 'Firebase/Supabase'] },
  { title: 'UI/UX & Creative', icon: '✎', items: ['Wireframing', 'Prototyping', 'Visual Design', 'Responsive Design', 'Video Editing', 'Motion Graphics'] },
];
const toolGroups = [
  { title: 'Development & Documentation Tools', icon: '〈/〉', items: ['Microsoft Visual Studio Code', 'MySQL Workbench', 'draw.io', 'Vercel'] },
  { title: 'Design & Creative Tools', icon: '◈', items: ['Figma', 'Canva', 'Adobe After Effects'] },
  { title: 'Productivity & Collaboration Tools', icon: '▤', items: ['Google Workspace',  'Zoom', 'Google Meet', 'Microsoft Teams'] },
];
const certifications = [
  { id: '620d3fdd-170a-4685-9938-56081f9e7457', title: 'Networking Basics', date: 'May 8, 2025' },
  { id: '0830b470-0e6f-4f9a-a25c-fb3634ab3449', title: 'Networking Devices and Initial Configuration', date: 'May 20, 2025' },
  { id: '2658c064-622a-4035-9809-eed80e25598f', title: 'Network Addressing and Basic Troubleshooting', date: 'May 20, 2025' },
  { id: 'e65caeb2-e63d-4a90-a8a3-6c1632f7603c', title: 'Network Support and Security', date: 'May 20, 2025' },
];
const artworks = [
  { key: 'whales', image: '/assets/edits/save-the-whales.jpg', alt: 'Save the Whales environmental awareness poster', type: 'Environmental poster · Photoshop', title: 'Save the Whales', description: 'An awareness-focused composition highlighting ocean pollution through visual contrast and impactful typography.' },
  { key: 'retro', image: '/assets/edits/retro-interface.jpg', alt: 'Retro computer desktop interface artwork', type: 'Digital composition · Photoshop', title: 'Retro Interface', description: 'A nostalgic desktop-inspired visual built around layered windows, texture, and a vintage digital aesthetic.' },
  { key: 'coffee', image: '/assets/edits/grab-your-caffeine.png', alt: 'Grab Your Caffeine promotional coffee poster', type: 'Promotional poster · Photoshop', title: 'Grab Your Caffeine', description: 'A coffee-themed promotional layout using bold display type, warm tones, and product imagery.' },
  { key: 'evolve', image: '/assets/edits/evolve-magazine.jpg', alt: 'Evolve magazine cover design', type: 'Editorial design · Photoshop', title: 'Evolve — Magazine Cover', description: 'An editorial cover concept combining portrait photography, strong typography, and a vibrant color palette.' },
];
const videoEdits = [
  { title: 'Mataya-Taya Advertisement', type: 'Promotional edit', src: '/assets/videos/mataya-taya-advertisement.mp4' },
  { title: 'Monogram', type: 'Monogram Edit', src: '/assets/videos/9x13-framing.mp4' },
];
const photos = [
  { image: '/assets/photography/evening-light.jpg', label: 'Evening Light', alt: 'Orange sunset over a busy street with power lines, trees, and vehicles.' },
  { image: '/assets/photography/curved-architecture.jpg', label: 'Curved Architecture', alt: 'Curved modern building silhouetted against a soft dusk sky.' },
  { image: '/assets/photography/afterglow.jpg', label: 'Afterglow', alt: 'Warm orange evening sky above a shopping street and parked cars.' },
  { image: '/assets/photography/neon-facade.jpg', label: 'Neon Facade', alt: 'Geometric building facade filled with colorful neon signs at night.' },
  { image: '/assets/photography/recaffeinate.jpg', label: 'Recaffeinate', alt: 'Cafe storefront glowing warmly at night, partly framed by a large leaf.' },
  { image: '/assets/photography/city-in-monochrome.jpg', label: 'City in Monochrome', alt: 'Black-and-white view of city buildings and traffic from above.' },
  { image: '/assets/photography/camera-wall.jpg', label: 'Camera Wall', alt: 'Collection of vintage cameras displayed against a bright textured wall.' },
  { image: '/assets/photography/ferris-wheel-lights.jpg', label: 'Ferris Wheel Lights', alt: 'Ferris wheel lit with vivid purple and blue lights against the night sky.' },
];

const projects = [
  { title: 'MYONAS WIREFRAME', kind: 'figma', type: 'Figma wireframe', image: '/assets/projects/myonas.jpg', alt: 'MYONAS workout concept cover with a monochrome fitness illustration.', href: 'https://www.figma.com/design/3uL5JdWcoii2ghinMESx5c/MYONAS-WORKOUT-WIREFRAME?node-id=0-1&t=iH1muNVhRCslhfDh-1' },
  { title: 'KAHIDLAW CAFE WIREFRAME', kind: 'figma', type: 'Figma wireframe', image: '/assets/projects/kahidlaw.jpg', alt: 'Kahidlaw Cafe website concept with a dark cafe hero and editorial layout.', href: 'https://www.figma.com/design/Rnl0Xk9lNxChvjvdZXdVsV/MOCKUP_KAHIDLAWCAFE?node-id=0-1&t=HdV8q09cgToTXAjA-1' },
  { title: 'ARTA WIREFRAME', kind: 'figma', type: 'Figma wireframe', image: '/assets/projects/arta.jpg', alt: 'ARTA anti-red-tape portal sign-in concept for Valenzuela City.', href: 'https://www.figma.com/design/H1GHoc3B0UYYr4XvDEswf6/ARTA-WIREFRAME?node-id=0-1&t=0l29HQ8Xp7vo8oN6-1' },
  { title: 'IDETECT WIREFRAME', kind: 'figma', type: 'Figma wireframe', image: '/assets/projects/idetect.jpg', alt: 'IDETECT staff access card sign-in portal concept.', href: 'https://www.figma.com/design/MmFOx2QWDFwQLYZqaN905d/IDETECT-WIREFRAME?node-id=0-1&t=vgLi5RC4ykV6kyFP-1' },
  { title: 'Mataya-Taya Spinoff', kind: 'game', type: 'Game · Windows & Android', image: '/assets/projects/mataya-taya-spinoff.png', alt: 'Pixel-art Mataya-Taya game screen with leaderboard and play and quit options.', description: 'A pixel-art endless runner inspired by Taya-Taya.', href: 'https://maeluis.itch.io/mataya-taya-spinoff' },
  { title: "THE SMILE I DIDN'T MEAN TO SHOW", kind: 'game', type: 'Game · Windows & Android', image: '/assets/projects/the-smile-i-didnt-mean-to-show.png', alt: 'The Smile I Didn’t Mean to Show game menu over a sunset scene.', description: 'A narrative simulation about a quiet girl and two very different boys.', href: 'https://maeluis.itch.io/tsidmts' },
];
function SectionHeading({ kicker, title, note }) {
  return <div className="section-head"><div><div className="kicker">{kicker}</div><h2>{title}</h2></div><p className="section-note">{note}</p></div>;
}

function Hero({ theme }) {
  const light = theme === 'light';
  return (
    <section className={`hero hero--${theme}`} id="home">
      <div className="hero-liquid" aria-hidden="true">
        <LiquidEther
          colors={light ? ['#DDEBFF', '#6EAAFF', '#174FA5'] : ['#07101F', '#1767D2', '#C5E4FF']}
          lightMode={light}
          intensity={0.85}
          mouseForce={16}
          cursorSize={110}
          persistence={0.78}
          resolution={0.35}
          autoDemo
          autoSpeed={0.32}
          autoIntensity={1.5}
          maxDevicePixelRatio={1.35}
          className="hero-liquid-canvas"
        />
      </div>
      <div className="wrap">
        <div className="hero-layout">
          <div className="hero-content">
            <div className="eyebrow">Portfolio &middot; Front End &middot; Design &middot; Editing</div>
            <h1>Vesti <span>Mercado</span></h1>
            <p className="hero-copy">I'm a Front End Developer, Designer, and Editor who enjoys bringing thoughtful ideas to life through clear visuals and considered digital experiences.</p>
            <div className="actions"><a className="button" href="/projects.html">Explore my work <span aria-hidden="true">&#8599;</span></a><a className="button secondary" href="/contact.html">Get in touch</a></div>
          </div>
          <figure className="hero-portrait">
            <img src="/assets/profile/vesti-mercado.png" alt="Portrait of Vesti Mercado wearing glasses and a black shirt." width="2000" height="2000" />
          </figure>
        </div>
      </div>
    </section>
  );
}

function About() {
  const [activePanel, setActivePanel] = useState('skills');

  return (
    <section className="section about-page" id="about"><div className="wrap">
      <article className="about-profile">
        <div className="about-profile-copy">
          <div className="kicker">About me</div>
          <h1>Hi, I’m <span>Vesti</span></h1>
          <p className="about-intro">I’m a front-end developer, designer, and editor who enjoys making digital experiences clear, thoughtful, and useful.</p>
          <p className="about-description">My work spans interface design, web development, visual compositions, and video editing. I like taking an idea from a rough concept to a polished result.</p>
          <ul className="about-focus" aria-label="Areas of focus">
            <li>Front-end development</li><li>UI/UX &amp; visual design</li><li>Video editing</li>
          </ul>
          <div className="actions about-actions"><a className="button" href="/projects.html">View projects</a><a className="button secondary" href="/contact.html">Get in touch</a></div>
        </div>
      </article>

      <section className="about-expertise" aria-labelledby="about-expertise-title">
        <header className="about-expertise-heading">
          <div><div className="kicker">What I work with</div><h2 id="about-expertise-title">Skills &amp; tools</h2></div>
          <p>Explore the technologies and software I use across my work.</p>
        </header>
        <div className="about-tabs" role="group" aria-label="Choose skills or tools">
          <button className="about-tab" type="button" aria-pressed={activePanel === 'skills'} onClick={() => setActivePanel('skills')}>Technical skills</button>
          <button className="about-tab" type="button" aria-pressed={activePanel === 'tools'} onClick={() => setActivePanel('tools')}>Tools &amp; software</button>
        </div>
        <div className="about-panel" key={activePanel}>
          {activePanel === 'skills' ? <>
            <header className="skills-heading"><h3>Technical Skills</h3><span aria-hidden="true" /></header>
            <div className="technical-skill-groups" aria-label="Technical skills grouped by category">
              {skillGroups.map(({ title, icon, items }) => <article className="technical-skill-card" key={title}>
                <div className="technical-skill-title"><span className="skill-icon" aria-hidden="true">{icon}</span><h4>{title}</h4></div>
                <ul className="skill-chip-list">{items.map((item) => <li className="skill-chip" key={item}>{item}</li>)}</ul>
              </article>)}
            </div>
          </> : <>
            <header className="skills-heading"><h3>Tools &amp; Software</h3><span aria-hidden="true" /></header>
            <div className="tool-groups" aria-label="Tools and software grouped by category">
              {toolGroups.map(({ title, icon, items }) => <article className="tool-card" key={title}>
                <h4>{title}</h4>
                <ul className="tool-list">{items.map((item) => <li key={item}><span className="tool-icon" aria-hidden="true">{icon}</span><span>{item}</span></li>)}</ul>
              </article>)}
            </div>
          </>}
        </div>
      </section>
    </div></section>
  );
}

function ProjectCards({ items, compact = false }) {
  return <div className={`cards portfolio-grid${compact ? ' portfolio-grid--compact' : ''}`}>{items.map((project, index) => {
        return <article className="card project-card" key={project.title}>
          <div className="card-top"><div><span className="edit-type">{project.type}</span><h3>{project.title}</h3></div><span className="index">{String(index + 1).padStart(2, '0')}</span></div>
          <a className={`project-preview${project.title === 'MYONAS WIREFRAME' ? ' project-preview--contain' : ''}`} href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title}`}>
            <img src={project.image} alt={project.alt} loading="lazy" />
          </a>
          {project.description && <p>{project.description}</p>}
          <a className="button secondary" href={project.href} target="_blank" rel="noopener noreferrer">{project.kind === 'figma' ? 'Open Figma file' : 'View on itch.io'} <span aria-hidden="true">↗</span></a>
        </article>;
  })}</div>;
}

const workFilters = ['All work', 'UI/UX', 'Games', 'Graphic design', 'Photography', 'Video'];

function Projects({ initialFilter = 'All work' }) {
  const [filter, setFilter] = useState(initialFilter);
  const { theme } = useTheme();
  const masonryItems = useMemo(() => artworks
    .map((item) => ({
      id: item.key,
      img: item.image,
      title: item.title,
      description: item.description,
      alt: item.alt,
    })), []);

  return (
    <section className="section portfolio-section" id="portfolio"><div className="wrap">
      <SectionHeading kicker="Selected work" title="Projects" note="Interfaces, games, visual design, photography, and video work in one place." />
      <div className="work-filters" role="group" aria-label="Filter projects by category">
        {workFilters.map((item) => <button type="button" key={item} className={`work-filter${filter === item ? ' is-active' : ''}`} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
      </div>
      {(filter === 'All work' || filter === 'UI/UX') && <section className="work-category" aria-labelledby="work-ui-title">
        <div className="work-category-heading"><h3 id="work-ui-title">UI/UX & wireframes</h3><span>{projects.filter((item) => item.kind === 'figma').length} projects</span></div>
        <ProjectCards items={projects.filter((item) => item.kind === 'figma')} compact />
      </section>}
      {(filter === 'All work' || filter === 'Games') && <section className="work-category" aria-labelledby="work-games-title">
        <div className="work-category-heading"><h3 id="work-games-title">Games</h3><span>{projects.filter((item) => item.kind === 'game').length} projects</span></div>
        <ProjectCards items={projects.filter((item) => item.kind === 'game')} compact />
      </section>}
      {(filter === 'All work' || filter === 'Graphic design') && <section className="work-category" aria-labelledby="work-design-title">
        <div className="work-category-heading"><h3 id="work-design-title">Graphic design & edits</h3><span>{artworks.length} pieces</span></div>
        <div className="works-masonry-frame">
          <Masonry
            items={masonryItems}
            columnWidth={250}
            columns="auto"
            gap={14}
            radius={16}
            animateFrom="bottom"
            stagger={0.06}
            duration={0.65}
            blurToFocus
            revealOnScroll
            hoverEffect="tilt"
            focusOnHover
            captions="hover"
            parallax={0.1}
            lightbox
            draggable
            className="works-masonry"
          />
        </div>
      </section>}
      {(filter === 'All work' || filter === 'Photography') && <section className="work-category" id="photography" aria-labelledby="work-photography-title">
        <div className="work-category-heading"><h3 id="work-photography-title">Photography</h3><span>{photos.length} photos</span></div>
        <AccordionGallery
          items={photos}
          accentColor={theme === 'light' ? '#155fb8' : '#71b5ff'}
          defaultIndex={2}
          expandRatio={0.52}
          trigger="hover"
          height={460}
          gap={10}
          radius={16}
          className="photography-accordion"
        />
        <p className="gallery-hint">Hover, focus, or tap a frame to explore each photograph.</p>
      </section>}
      {(filter === 'All work' || filter === 'Video') && <section className="work-category" aria-labelledby="work-video-title">
        <div className="work-category-heading"><h3 id="work-video-title">Video edits</h3><span>{videoEdits.length} videos</span></div>
        <div className="video-grid">{videoEdits.map((video, index) => <article className="edit-card video-card" key={video.src}>
        <video className="video-player" controls preload="none" playsInline aria-label={`${video.title} video`}>
          <source src={video.src} type="video/mp4" />
          Your browser does not support embedded video. <a href={video.src}>Open the video file</a>.
        </video>
        <div className="edit-info"><div><span className="edit-type">{video.type}</span><h3>{video.title}</h3></div><span className="edit-number">{String(index + 1).padStart(2, '0')}</span></div>
      </article>)}</div>
      </section>}
    </div></section>
  );
}

function Certifications() {
  return (
    <section className="section" id="certifications"><div className="wrap">
      <SectionHeading kicker="Learning & credentials" title="Certifications" note="Cisco Networking Academy course certificates completed in May 2025." />
      <div className="cards">{certifications.map(({ id, title, date }, index) => <article className="card" key={id}>
        <div className="card-top"><h3>{title}</h3><span className="index">{String(index + 1).padStart(2, '0')}</span></div>
        <div className="cert-meta">Cisco Networking Academy · Completed {date}</div>
        <a className="button secondary" href={`https://www.netacad.com/certificates/?issuanceId=${id}`} target="_blank" rel="noopener noreferrer">Verify credential ↗</a>
      </article>)}</div>
    </div></section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  async function copyEmail() {
    try { await navigator.clipboard.writeText(email); setCopied(true); window.setTimeout(() => setCopied(false), 2200); }
    catch { window.location.href = `mailto:${email}`; }
  }
  return (
    <section className="section" id="contact"><div className="wrap"><div className="contact-box">
      <div><div className="kicker">Let's connect</div><h2>Have a project in mind?</h2><p>Reach out by email or find me on social media.</p><a className="email" href={`mailto:${email}`}>{email}</a>
        <nav className="social-links" aria-label="Social profiles">{socialLinks.map(({ name, short, href }) => <a className="social-link" href={href} key={name} target="_blank" rel="noopener noreferrer"><span aria-hidden="true">{short}</span>{name}</a>)}</nav>
      </div>
      <div className="contact-actions"><a className="button" href={`mailto:${email}`}>Send an email</a><button className="button secondary" type="button" onClick={copyEmail}>{copied ? 'Email copied' : 'Copy email'}</button></div>
    </div></div></section>
  );
}

function CVPreview() {
  const cvUrl = '/assets/cv/vesti-mercado-cv-public.pdf';
  return (
    <section className="section cv-section" id="cv"><div className="wrap">
      <SectionHeading kicker="Curriculum Vitae" title="My CV" note="Preview the public edition or download a copy." />
      <div className="cv-actions">
        <a className="button" href={cvUrl} download="Vesti-Mercado-CV.pdf">Download CV <span aria-hidden="true">↓</span></a>
        <a className="button secondary" href={cvUrl} target="_blank" rel="noopener noreferrer">Open full preview <span aria-hidden="true">↗</span></a>
      </div>
      <div className="cv-preview-frame">
        <object data={`${cvUrl}#view=FitH`} type="application/pdf" aria-label="Preview of Vesti Mercado's CV">
          <p>PDF preview isn't supported in this browser. <a href={cvUrl} download="Vesti-Mercado-CV.pdf">Download the CV PDF</a>.</p>
        </object>
      </div>
      <p className="cv-public-note">This public edition omits private contact details, school names, and references.</p>
    </div></section>
  );
}

function HomeLinks() {
  const pages = [
    { href: '/about.html', title: 'About & Skills', detail: 'Background, focus, and skills.' },
    { href: '/projects.html', title: 'Projects', detail: 'Browse interface, game, design, video, and photography work.' },
    { href: '/certifications.html', title: 'Certifications', detail: 'Open credentials to verify them.' },
  ];
  return <section className="section home-pages"><div className="wrap">
    <SectionHeading kicker="Explore the portfolio" title="Choose a page" note="Jump into the area you want to explore." />
    <div className="cards">{pages.map((item, index) => <a className="card home-page-card" href={item.href} key={item.href}>
      <div className="card-top"><h3>{item.title}</h3><span className="index">{String(index + 1).padStart(2, '0')}</span></div>
      <p>{item.detail}</p><span className="home-page-link">Explore page <span aria-hidden="true">↗</span></span>
    </a>)}</div>
    <div className="home-contact-link"><span>Want to get in touch?</span><a className="button secondary" href="/contact.html">Contact Vesti</a></div>
  </div></section>;
}

export default function App({ page = 'home' }) {
  const { theme } = useTheme();
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    document.querySelectorAll('.section-head,.about-grid,.card,.contact-box,.edit-card').forEach((element, index) => {
      element.classList.add('reveal');
      if (element.classList.contains('card') || element.classList.contains('edit-card')) element.style.transitionDelay = `${(index % 4) * 70}ms`;
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  const pageContent = {
    home: <><Hero theme={theme} /><CVPreview /><HomeLinks /></>,
    about: <About />,
    projects: <Projects />,
    works: <Projects initialFilter="Graphic design" />,
    video: <Projects initialFilter="Video" />,
    certifications: <Certifications />,
    contact: <Contact />,
  }[page] ?? <><Hero theme={theme} /><HomeLinks /></>;

  return <>
    <Navigation page={page} />
    <main>{pageContent}</main>
    <footer className="footer wrap"><span>© {new Date().getFullYear()} Vesti Mercado</span><a href="/">Back to home ↑</a></footer>
  </>;
}
