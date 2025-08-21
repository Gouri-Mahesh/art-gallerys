
document.addEventListener('DOMContentLoaded', () => {
  AOS.init({ once: true, duration: 700, easing: 'ease-out-cubic' });
  const btn = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) btn.style.display = 'block'; else btn.style.display = 'none';
  });
  btn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Simple client-side filter on art list page (if present)
  const searchInput = document.getElementById('searchInput');
  const cards = document.querySelectorAll('[data-art-card]');
  if (searchInput && cards.length) {
    searchInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase();
      cards.forEach(c => {
        const text = (c.getAttribute('data-title') + ' ' + c.getAttribute('data-artist')).toLowerCase();
        c.parentElement.style.display = text.includes(q) ? '' : 'none';
      });
    });
  }
});
