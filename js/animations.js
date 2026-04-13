/* ═══════════════════════════════════════════════════
   ANIMATIONS — Scroll Reveal & Counter
   ═══════════════════════════════════════════════════ */

class ScrollReveal {
  constructor() {
    this.observer = null;
    this.init();
  }

  init() {
    // Check for reduced motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll(
        '.reveal-up, .reveal-left, .reveal-right, .reveal-scale, .stagger-children'
      ).forEach(el => el.classList.add('visible'));
      return;
    }

    this.createObserver();
    this.scan();
  }

  createObserver() {
    const options = {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    };

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          this.observer.unobserve(entry.target);
        }
      });
    }, options);
  }

  /**
   * Scan and observe all reveal elements.
   * Called after initial load AND after dynamic content render.
   */
  scan() {
    if (!this.observer) return;
    const elements = document.querySelectorAll(
      '.reveal-up:not(.visible), .reveal-left:not(.visible), .reveal-right:not(.visible), .reveal-scale:not(.visible), .stagger-children:not(.visible)'
    );
    elements.forEach(el => this.observer.observe(el));
  }
}

/**
 * Animated number counter
 */
class CounterAnimation {
  constructor() {
    this.init();
  }

  init() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animate(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
  }

  animate(el) {
    const target = parseInt(el.getAttribute('data-count'));
    const duration = 2000;
    const start = performance.now();

    const update = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);

      el.textContent = current.toLocaleString();

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = target.toLocaleString();
      }
    };

    requestAnimationFrame(update);
  }
}

/**
 * Parallax effect for about section
 */
class ParallaxEffect {
  constructor() {
    this.bg = document.querySelector('.about__parallax-bg');
    if (!this.bg) return;
    this.init();
  }

  init() {
    let ticking = false;

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          this.update();
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  update() {
    const section = document.getElementById('about');
    if (!section) return;

    const rect = section.getBoundingClientRect();
    const vh = window.innerHeight;

    if (rect.top < vh && rect.bottom > 0) {
      const progress = (vh - rect.top) / (vh + rect.height);
      const offset = (progress - 0.5) * 60;
      this.bg.style.transform = `translateY(${offset}px)`;
    }
  }
}

// Export for use by app.js
window.scrollRevealInstance = null;

document.addEventListener('DOMContentLoaded', () => {
  window.scrollRevealInstance = new ScrollReveal();
  new CounterAnimation();
  new ParallaxEffect();
});
