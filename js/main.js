/* =============================================
   JOHN PATRICK GONZALES — PORTFOLIO JS
   ============================================= */

// ─── THEME TOGGLE ───────────────────────────────
const getStoredTheme = () => localStorage.getItem('theme');
const setStoredTheme = (theme) => localStorage.setItem('theme', theme);
const getPreferredTheme = () => getStoredTheme() || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  document.querySelectorAll('.theme-toggle').forEach(btn => {
    const icon = btn.querySelector('i') || btn;
    if (btn.querySelector('i')) {
      btn.querySelector('i').className = theme === 'dark' ? 'ri-sun-line' : 'ri-moon-line';
    }
    btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  });
}

function initTheme() {
  applyTheme(getPreferredTheme());
}

document.addEventListener('DOMContentLoaded', () => {
  // Re-apply theme after any component injection (project sub-pages)
  applyTheme(getPreferredTheme());

  document.querySelectorAll('.theme-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      setStoredTheme(next);
      applyTheme(next);
    });
  });
});

// ─── NAVBAR SCROLL ──────────────────────────────
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  navbar.classList.toggle('scrolled', window.scrollY > 20);

  // Back to top
  const btt = document.querySelector('.back-to-top');
  if (btt) btt.classList.toggle('visible', window.scrollY > 400);
}, { passive: true });

// ─── MOBILE NAV ─────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
    });
    mobileNav.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
      });
    });
  }
});

// ─── ACTIVE NAV LINK ────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link[data-page]').forEach(link => {
    if (link.dataset.page === path) {
      link.classList.add('active');
    }
  });
});

// ─── SCROLL REVEAL ──────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  reveals.forEach(el => observer.observe(el));
});

// ─── SKILL BARS ─────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const bars = document.querySelectorAll('.skill-bar-fill');
  if (!bars.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        fill.style.width = fill.dataset.width || '0%';
        observer.unobserve(fill);
      }
    });
  }, { threshold: 0.3 });
  bars.forEach(bar => observer.observe(bar));
});

// ─── BACK TO TOP ────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const btt = document.querySelector('.back-to-top');
  if (btt) {
    btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }
});

// ─── CONTACT FORM ───────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('#contact-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="ri-check-line"></i> Message Sent!';
    btn.disabled = true;
    btn.style.background = '#22c55e';
    setTimeout(() => {
      btn.innerHTML = originalText;
      btn.disabled = false;
      btn.style.background = '';
      form.reset();
    }, 3500);
  });
});

// ─── TYPED EFFECT (Hero) ────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const typedEl = document.querySelector('.typed-text');
  if (!typedEl) return;
  const words = ['SEO Specialist', 'UI/UX Designer', 'Web Developer', 'Problem Solver'];
  let wordIndex = 0, charIndex = 0, isDeleting = false;

  function type() {
    const word = words[wordIndex];
    if (isDeleting) {
      typedEl.textContent = word.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typedEl.textContent = word.substring(0, charIndex + 1);
      charIndex++;
    }
    let delay = isDeleting ? 60 : 100;
    if (!isDeleting && charIndex === word.length) {
      delay = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      delay = 400;
    }
    setTimeout(type, delay);
  }
  setTimeout(type, 600);
});

// ─── SMOOTH ANCHOR LINKS ────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ─── CURSOR GLOW (optional subtle effect) ───────
document.addEventListener('DOMContentLoaded', () => {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position:fixed; pointer-events:none; z-index:9999;
    width:300px; height:300px; border-radius:50%;
    background:radial-gradient(circle, rgba(192,57,43,0.04) 0%, transparent 70%);
    transform:translate(-50%,-50%); transition:opacity 0.3s;
    top:-150px; left:-150px;
  `;
  document.body.appendChild(glow);
  document.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  }, { passive: true });
});
