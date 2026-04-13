/* ═══════════════════════════════════════════════════
   HERO — Canvas Frame Animation Engine
   ═══════════════════════════════════════════════════ */

class HeroAnimationEngine {
  constructor() {
    this.canvas = document.getElementById('hero-canvas');
    this.ctx = this.canvas.getContext('2d');
    this.progressBar = document.getElementById('hero-progress');
    this.scrollIndicator = document.getElementById('scroll-indicator');

    this.totalFrames = 40;
    this.currentFrame = 0;
    this.targetFrame = 0;
    this.images = [];
    this.loadedCount = 0;
    this.isReady = false;

    this.init();
  }

  init() {
    this.resize();
    this.preloadImages();
    this.bindEvents();
  }

  /**
   * Pre-load all animation frames
   */
  preloadImages() {
    for (let i = 0; i < this.totalFrames; i++) {
      const img = new Image();
      img.src = `public/frames/frame_${i}.jpg`;
      img.onload = () => {
        this.loadedCount++;
        if (this.loadedCount === this.totalFrames) {
          this.isReady = true;
          this.drawFrame(0);
        }
      };
      img.onerror = () => {
        console.warn(`Failed to load frame_${i}.jpg`);
        this.loadedCount++;
        if (this.loadedCount === this.totalFrames) {
          this.isReady = true;
          this.drawFrame(0);
        }
      };
      this.images[i] = img;
    }
  }

  /**
   * Draw a specific frame on canvas with cover-fit
   */
  drawFrame(index) {
    if (!this.images[index] || !this.images[index].complete || !this.images[index].naturalWidth) return;

    const img = this.images[index];
    const cw = this.displayWidth;
    const ch = this.displayHeight;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;

    // Cover fit calculation
    const scale = Math.max(cw / iw, ch / ih);
    const sw = iw * scale;
    const sh = ih * scale;
    const sx = (cw - sw) / 2;
    const sy = (ch - sh) / 2;

    this.ctx.clearRect(0, 0, cw, ch);
    this.ctx.drawImage(img, sx, sy, sw, sh);
  }

  /**
   * Canvas resize handler
   */
  resize() {
    const dpr = window.devicePixelRatio || 1;
    this.displayWidth = window.innerWidth;
    this.displayHeight = window.innerHeight;

    this.canvas.width = this.displayWidth * dpr;
    this.canvas.height = this.displayHeight * dpr;
    this.canvas.style.width = this.displayWidth + 'px';
    this.canvas.style.height = this.displayHeight + 'px';

    // Reset transform and apply DPR scale
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (this.isReady) {
      this.drawFrame(Math.round(this.currentFrame));
    }
  }

  /**
   * Bind scroll & resize events
   */
  bindEvents() {
    let ticking = false;

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          this.onScroll();
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });

    window.addEventListener('resize', () => {
      this.resize();
    });

    // Smooth interpolation loop
    this.interpolate();
  }

  /**
   * Calculate target frame based on scroll position
   */
  onScroll() {
    const heroSection = document.getElementById('hero');
    const rect = heroSection.getBoundingClientRect();
    const scrollableHeight = heroSection.offsetHeight - window.innerHeight;
    const scrolled = Math.max(0, -rect.top);
    const progress = Math.min(1, Math.max(0, scrolled / scrollableHeight));

    this.targetFrame = progress * (this.totalFrames - 1);

    // Update progress bar
    if (this.progressBar) {
      this.progressBar.style.width = `${progress * 100}%`;
    }

    // Fade scroll indicator
    if (this.scrollIndicator) {
      this.scrollIndicator.style.opacity = progress < 0.1 ? 1 - (progress * 10) : 0;
    }
  }

  /**
   * Smooth interpolation between frames (60fps)
   */
  interpolate() {
    const lerp = (a, b, t) => a + (b - a) * t;
    const ease = 0.12;

    const animate = () => {
      if (this.isReady) {
        this.currentFrame = lerp(this.currentFrame, this.targetFrame, ease);

        // Snap if very close
        if (Math.abs(this.currentFrame - this.targetFrame) < 0.01) {
          this.currentFrame = this.targetFrame;
        }

        const frameIndex = Math.round(this.currentFrame);
        this.drawFrame(frameIndex);
      }

      requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  window.heroEngine = new HeroAnimationEngine();
});
