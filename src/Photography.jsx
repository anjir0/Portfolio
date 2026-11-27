import { useEffect, useState } from 'react';

const photos = [
  { src: 'evening-light.jpg', title: 'Evening Light', alt: 'Orange sunset over a busy street with power lines, trees, and vehicles.' },
  { src: 'curved-architecture.jpg', title: 'Curved Architecture', alt: 'Curved modern building silhouetted against a soft dusk sky.' },
  { src: 'afterglow.jpg', title: 'Afterglow', alt: 'Warm orange evening sky above a shopping street and parked cars.' },
  { src: 'neon-facade.jpg', title: 'Neon Facade', alt: 'Geometric building facade filled with colorful neon signs at night.' },
  { src: 'recaffeinate.jpg', title: 'Recaffeinate', alt: 'Cafe storefront glowing warmly at night, partly framed by a large leaf.' },
  { src: 'city-in-monochrome.jpg', title: 'City in Monochrome', alt: 'Black-and-white view of city buildings and traffic from above.' },
  { src: 'camera-wall.jpg', title: 'Camera Wall', alt: 'Collection of vintage cameras displayed against a bright textured wall.' },
  { src: 'ferris-wheel-lights.jpg', title: 'Ferris Wheel Lights', alt: 'Ferris wheel lit with vivid purple and blue lights against the night sky.' },
];

export default function Photography() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  useEffect(() => {
    if (!selectedPhoto) return undefined;
    function onKeyDown(event) {
      if (event.key === 'Escape') setSelectedPhoto(null);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedPhoto]);

  return (
    <div className="photography-page" id="top">
      <header className="topbar">
        <nav className="nav wrap" aria-label="Photography navigation">
          <a className="brand" href="/">VM<span aria-hidden="true">.</span><span className="sr-only"> Vesti Mercado</span></a>
          <div className="navlinks"><a href="/">Portfolio</a><a href="/#edits">Works &amp; Edits</a><a href="/#video-edits">Video Edits</a><a href="#top" aria-current="page">Photography</a></div>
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
            <div className="photo-gallery">
              {photos.map((photo, index) => (
                <button className="photo-card" type="button" key={photo.src} onClick={() => setSelectedPhoto(photo)} aria-label={`View photo: ${photo.title}`}>
                  <img src={`/assets/photography/${photo.src}`} alt={photo.alt} loading="lazy" />
                  <span className="photo-caption"><span>{photo.title}</span><span className="photo-index">{String(index + 1).padStart(2, '0')}</span></span>
                </button>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="footer wrap"><span>Vesti Mercado · Photography</span><a href="#top">Back to top ↑</a></footer>
      {selectedPhoto && (
        <div className="photo-lightbox" onClick={() => setSelectedPhoto(null)}>
          <div className="photo-dialog" role="dialog" aria-modal="true" aria-label={selectedPhoto.title} onClick={(event) => event.stopPropagation()}>
            <button className="photo-close" type="button" onClick={() => setSelectedPhoto(null)} aria-label="Close photo">×</button>
            <img src={`/assets/photography/${selectedPhoto.src}`} alt={selectedPhoto.alt} />
            <p>{selectedPhoto.title}</p>
          </div>
        </div>
      )}
    </div>
  );
}
