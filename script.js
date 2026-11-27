const email = 'vmercado04052004@gmail.com';
    document.getElementById('year').textContent = new Date().getFullYear();
    document.getElementById('copy-email').addEventListener('click', async event => {
      const button = event.currentTarget;
      try { await navigator.clipboard.writeText(email); button.textContent = 'Email copied'; }
      catch { window.location.href = `mailto:${email}`; button.textContent = 'Opening email'; }
      window.setTimeout(() => { button.textContent = 'Copy email'; }, 2200);
    });
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
      }), { threshold: 0.12 });
      document.querySelectorAll('.section-head,.about-grid,.card,.contact-box').forEach((item, index) => {
        item.classList.add('reveal');
        if (item.classList.contains('card')) item.style.transitionDelay = `${(index % 4) * 70}ms`;
        observer.observe(item);
      });
    }


/* Load the portfolio artwork previews from the compact image bundle. */
(async () => {
  try {
    const response = await fetch('assets/edits/images.json');
    if (!response.ok) throw new Error('Artwork bundle unavailable');
    const artwork = await response.json();
    document.querySelectorAll('[data-artwork]').forEach(link => {
      const encoded = artwork[link.dataset.artwork];
      if (!encoded) return;
      const source = 'data:image/webp;base64,' + encoded;
      link.href = source;
      const image = link.querySelector('img');
      if (image) image.src = source;
    });
  } catch (error) {
    console.error('Could not load Works & Edits artwork:', error);
  }
})();
