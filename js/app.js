/* ═══════════════════════════════════════════════════
   APP — Main Application Controller
   ═══════════════════════════════════════════════════ */

class App {
  constructor() {
    this.init();
  }

  init() {
    this.renderProducts();
    this.renderFeatures();
    this.initNavbar();
    this.initSmoothScroll();
    this.initPreloader();

    // Re-scan for reveal elements after dynamic content is injected
    requestAnimationFrame(() => {
      if (window.scrollRevealInstance) {
        window.scrollRevealInstance.scan();
      }
    });
  }

  /* ─── Render Product Cards ─── */
  renderProducts() {
    const grid = document.getElementById('products-grid');
    if (!grid) return;

    grid.classList.add('stagger-children');

    grid.innerHTML = PRODUCTS_DATA.map(product => `
      <div class="product-card" id="product-${product.id}">
        <div class="product-card__glow"></div>
        <div class="product-card__icon">${product.icon}</div>
        <h3 class="product-card__title">${product.title}</h3>
        <p class="product-card__desc">${product.description}</p>
        <span class="product-card__tag">${product.tag}</span>
      </div>
    `).join('');
  }

  /* ─── Render Feature Cards ─── */
  renderFeatures() {
    const grid = document.getElementById('features-grid');
    if (!grid) return;

    grid.classList.add('stagger-children');

    grid.innerHTML = FEATURES_DATA.map((feature, i) => `
      <div class="feature-card" id="feature-${i}">
        <div class="feature-card__icon">${feature.icon}</div>
        <h3 class="feature-card__title">${feature.title}</h3>
        <p class="feature-card__desc">${feature.description}</p>
      </div>
    `).join('');
  }

  /* ─── Navbar Scroll Behavior ─── */
  initNavbar() {
    const navbar = document.getElementById('navbar');
    const toggle = document.getElementById('nav-toggle');
    const menu = document.getElementById('nav-menu');
    const links = document.querySelectorAll('.navbar__link');

    // Scroll class
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const currentScroll = window.pageYOffset;

      if (currentScroll > 80) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }

      lastScroll = currentScroll;
    }, { passive: true });

    // Mobile toggle
    if (toggle && menu) {
      toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        menu.classList.toggle('open');
        document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
      });
    }

    // Close menu on link click
    links.forEach(link => {
      link.addEventListener('click', () => {
        if (menu.classList.contains('open')) {
          toggle.classList.remove('active');
          menu.classList.remove('open');
          document.body.style.overflow = '';
        }
      });
    });

    // Active link tracking
    this.trackActiveSection(links);
  }

  /* ─── Track Active Section for Nav ─── */
  trackActiveSection(links) {
    const sections = document.querySelectorAll('section[id]');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          links.forEach(link => {
            link.classList.toggle('active', link.getAttribute('data-section') === id);
          });
        }
      });
    }, {
      threshold: 0.3,
      rootMargin: '-80px 0px -50% 0px'
    });

    sections.forEach(section => observer.observe(section));
  }

  /* ─── Smooth Scroll for Anchor Links ─── */
  initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = anchor.getAttribute('href').slice(1);
        const target = document.getElementById(targetId);

        if (target) {
          const offset = targetId === 'hero' ? 0 : 72;
          const top = target.getBoundingClientRect().top + window.pageYOffset - offset;

          window.scrollTo({
            top,
            behavior: 'smooth'
          });
        }
      });
    });
  }

  /* ─── Preloader ─── */
  initPreloader() {
    const preloader = document.getElementById('preloader');
    document.body.classList.add('loading');

    window.addEventListener('load', () => {
      // Small delay for polish
      setTimeout(() => {
        preloader.classList.add('hidden');
        document.body.classList.remove('loading');
      }, 800);
    });

    // Fallback: force hide after 4 seconds
    setTimeout(() => {
      preloader.classList.add('hidden');
      document.body.classList.remove('loading');
    }, 4000);
  }
}

// Boot
document.addEventListener('DOMContentLoaded', () => {
  new App();
});
