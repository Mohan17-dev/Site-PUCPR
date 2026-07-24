// Header scroll effect
const header = document.getElementById('header');
const scrollTop = document.getElementById('scrollTop');
if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
    if (scrollTop) scrollTop.classList.toggle('visible', window.scrollY > 400);
  });
}

// Scroll animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// Search toggle
function toggleSearch() {
  document.getElementById('searchOverlay').classList.toggle('active');
  setTimeout(() => {
    const input = document.querySelector('.search-box input');
    if (input) input.focus();
  }, 300);
}

// Mobile nav toggle
function toggleMobileNav() {
  document.getElementById('mobileNav').classList.toggle('active');
  document.body.style.overflow = document.getElementById('mobileNav').classList.contains('active') ? 'hidden' : '';
}

// Close on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const search = document.getElementById('searchOverlay');
    const mobile = document.getElementById('mobileNav');
    if (search) search.classList.remove('active');
    if (mobile) mobile.classList.remove('active');
    document.body.style.overflow = '';
  }
});

// Search submit
function submitSearch() {
  const input = document.getElementById('searchInput');
  if (input && input.value.trim()) {
    window.open('https://www.pucpr.br/?s=' + encodeURIComponent(input.value), '_blank');
  }
}
