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
