// ===== NAVBAR SCROLL =====
const mainNav = document.getElementById('mainNav');
if (mainNav) {
  const onScroll = () => mainNav.classList.toggle('scrolled', window.scrollY > 20);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// ===== MOBILE MENU =====
const navToggleBtn = document.getElementById('navToggle');
const navMobileEl  = document.getElementById('navMobile');
if (navToggleBtn && navMobileEl) {
  navToggleBtn.addEventListener('click', () => {
    navToggleBtn.classList.toggle('open');
    navMobileEl.classList.toggle('open');
  });
  navMobileEl.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navToggleBtn.classList.remove('open');
      navMobileEl.classList.remove('open');
    });
  });
}

// ===== ACTIVE NAV LINK =====
document.addEventListener('DOMContentLoaded', () => {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(link => {
    const href = link.getAttribute('href');
    if (!href) return;
    if (href === page || (page === '' && href === 'index.html') || (page === 'index.html' && href === 'index.html')) {
      if (!link.classList.contains('nav-cta') && !link.classList.contains('nav-mobile-cta')) {
        link.classList.add('active');
      }
    }
  });
});

// ===== SCROLL REVEAL =====
document.addEventListener('DOMContentLoaded', () => {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
    });
  }, { threshold: 0.07, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => observer.observe(el));
});

// ===== PRODUCT GALLERY FILTER =====
document.addEventListener('DOMContentLoaded', () => {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  if (!filterBtns.length) return;
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      galleryItems.forEach(item => {
        if (filter === 'all' || item.dataset.cat === filter) {
          item.style.display = '';
          item.style.animation = 'fadeIn 0.35s ease';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
});

// ===== CONTACT FORM =====
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      form.style.display = 'none';
      document.getElementById('formSuccess')?.classList.add('show');
    });
  }
});

// ===== CSS ANIMATION =====
const styleEl = document.createElement('style');
styleEl.textContent = '@keyframes fadeIn { from { opacity:0; transform:scale(0.97); } to { opacity:1; transform:scale(1); } }';
document.head.appendChild(styleEl);
