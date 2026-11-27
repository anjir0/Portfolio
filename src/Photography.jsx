import AccordionGallery from './components/AccordionGallery.jsx';
import { ThemeToggle, useTheme } from './theme.jsx';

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

export default function Photography() {
  const { theme } = useTheme();
  return (
    <div className="photography-page" id="top">
      <header className="topbar">
        <nav className="nav wrap" aria-label="Photography navigation">
          <a className="brand" href="/">VM<span aria-hidden="true">.</span><span className="sr-only"> Vesti Mercado</span></a>
          <div className="navlinks"><a href="/">Portfolio</a><a href="/#edits">Works &amp; Edits</a><a href="/#video-edits">Video Edits</a><a href="#top" aria-current="page">Photography</a><ThemeToggle /></div>
        </nav>
      </header>
      <main>
        <section className="photo-hero">
          <div className="wrap">
            <div className="eyebrow">Light · Places · Details</div>
            <h1>Photography<span>.</span></h1>
            <p>A collection of moments, city scenes, and details captured along the way.</p>
          </div>
        </section>
        <section className="photo-gallery-section" aria-label="Photography gallery">
          <div className="wrap">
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
          </div>
        </section>
      </main>
      <footer className="footer wrap"><span>Vesti Mercado · Photography</span><a href="#top">Back to top ↑</a></footer>
    </div>
  );
}
