/* =============================================
   SHARED COMPONENTS — Navbar & Footer
   ============================================= */

function getNavbarHTML(base = '') {
  return `
  <nav class="navbar" role="navigation" aria-label="Main navigation">
    <div class="container">
      <a href="${base}index.html" class="nav-logo">
        <img src="${base}assets/Logo.png" alt="JPG Logo" />
        <span>JPGonzales</span>
      </a>
      <ul class="nav-links" role="list">
        <li><a href="${base}index.html"    class="nav-link" data-page="index.html">Home</a></li>
        <li><a href="${base}about.html"    class="nav-link" data-page="about.html">About</a></li>
        <li><a href="${base}projects.html" class="nav-link" data-page="projects.html">Projects</a></li>
        <li><a href="${base}resume.html"   class="nav-link" data-page="resume.html">Resume</a></li>
        <li><a href="${base}contact.html"  class="nav-link" data-page="contact.html">Contact</a></li>
      </ul>
      <div class="nav-actions">
        <button class="theme-toggle" aria-label="Switch to light mode"><i class="ri-sun-line"></i></button>
        <a href="${base}contact.html" class="btn btn-primary btn-sm">Hire Me</a>
        <button class="hamburger" aria-label="Toggle menu" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </nav>
  <div class="mobile-nav" aria-hidden="true">
    <div class="container">
      <a href="${base}index.html"    class="nav-link">Home</a>
      <a href="${base}about.html"    class="nav-link">About</a>
      <a href="${base}projects.html" class="nav-link">Projects</a>
      <a href="${base}resume.html"   class="nav-link">Resume</a>
      <a href="${base}contact.html"  class="nav-link">Contact</a>
    </div>
  </div>`;
}

function getFooterHTML(base = '') {
  return `
  <footer class="footer" role="contentinfo">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="${base}index.html" class="nav-logo" style="margin-bottom:1rem;display:inline-flex">
            <img src="${base}assets/Logo.png" alt="JPG Logo" />
            <span>JPGonzales</span>
          </a>
          <p class="footer-tagline">Aspiring SEO Specialist &amp; UI/UX Designer crafting user-centered experiences that rank and convert.</p>
          <div class="social-links">
            <a href="https://www.linkedin.com/in/jp-gonzales-2407a83316" class="social-link" aria-label="LinkedIn" target="_blank" rel="noopener"><i class="ri-linkedin-line"></i></a>
            <a href="#" class="social-link" aria-label="GitHub" target="_blank" rel="noopener"><i class="ri-github-line"></i></a>
            <a href="mailto:jp.gonzales167@gmail.com" class="social-link" aria-label="Email"><i class="ri-mail-line"></i></a>
          </div>
        </div>
        <div>
          <h4 class="footer-heading">Navigation</h4>
          <ul class="footer-links">
            <li><a href="${base}index.html"    class="footer-link">Home</a></li>
            <li><a href="${base}about.html"    class="footer-link">About</a></li>
            <li><a href="${base}projects.html" class="footer-link">Projects</a></li>
            <li><a href="${base}resume.html"   class="footer-link">Resume</a></li>
            <li><a href="${base}contact.html"  class="footer-link">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4 class="footer-heading">Projects</h4>
          <ul class="footer-links">
            <li><a href="${base}projects/snbgym.html"       class="footer-link">SNBGym</a></li>
            <li><a href="${base}projects/arcana-forge.html" class="footer-link">Arcana Forge</a></li>
            <li><a href="${base}projects/budgetwise.html"   class="footer-link">BudgetWise</a></li>
            <li><a href="${base}projects/seduire.html"      class="footer-link">SÉDUIRE</a></li>
          </ul>
        </div>
        <div>
          <h4 class="footer-heading">Contact</h4>
          <ul class="footer-links">
            <li><a href="mailto:jp.gonzales167@gmail.com" class="footer-link">jp.gonzales167@gmail.com</a></li>
            <li><a href="tel:09475529428" class="footer-link">0947 552 9428</a></li>
            <li class="footer-link" style="cursor:default">Pampanga, Philippines</li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; 2026 John Patrick Gonzales. All rights reserved.</span>
        <div class="footer-bottom-links"><a href="#">Privacy</a><a href="#">Terms</a></div>
      </div>
    </div>
  </footer>
  <button class="back-to-top" aria-label="Back to top"><i class="ri-arrow-up-line"></i></button>`;
}

// Determine base path (root vs /projects/ subdirectory)
const isSubPage = window.location.pathname.includes('/projects/');
const BASE = isSubPage ? '../' : '';

// Inject into page
document.addEventListener('DOMContentLoaded', () => {
  const navPlaceholder = document.getElementById('nav-placeholder');
  const footerPlaceholder = document.getElementById('footer-placeholder');
  if (navPlaceholder)    navPlaceholder.innerHTML    = getNavbarHTML(BASE);
  if (footerPlaceholder) footerPlaceholder.innerHTML = getFooterHTML(BASE);
});
