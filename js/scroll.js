/* ==========================================================================
   SCROLL — Lenis smooth scroll, ScrollTrigger sync, progress indicator
   ========================================================================== */

const ScrollManager = (() => {

  let lenis;

  const init = () => {
    const progressFill = document.getElementById('progressFill');
    const reduced = Utils.prefersReducedMotion();

    if (!reduced && typeof Lenis !== 'undefined') {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => 1 - Math.pow(1 - t, 3),
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.15
      });

      const raf = (time) => {
        lenis.raf(time);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);

      if (typeof ScrollTrigger !== 'undefined') {
        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add((time) => { lenis.raf(time * 1000); });
        gsap.ticker.lagSmoothing(0);
      }

      // Anchor links use Lenis' own smooth scrollTo
      document.querySelectorAll('a[href^="#"]').forEach((a) => {
        a.addEventListener('click', (e) => {
          const target = document.querySelector(a.getAttribute('href'));
          if (target) {
            e.preventDefault();
            lenis.scrollTo(target, { offset: -20, duration: 1.3 });
          }
        });
      });
    }

    // Scroll progress bar (works with or without Lenis)
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const pct = height > 0 ? (scrollTop / height) * 100 : 0;
      if (progressFill) progressFill.style.width = `${pct}%`;
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  };

  return { init, getLenis: () => lenis };
})();
