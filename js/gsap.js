/* ==========================================================================
   GSAP — scroll-triggered entrances, split-text reveals, tilts, counters
   ========================================================================== */

const GsapAnimations = (() => {

  const reduced = () => Utils.prefersReducedMotion();

  const registerPlugins = () => {
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }
  };

  /** Generic fade/slide reveal for [data-reveal] elements */
  const revealBasics = () => {
    document.querySelectorAll('[data-reveal]').forEach((el) => {
      gsap.fromTo(el,
        { opacity: 0, y: 34 },
        {
          opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true }
        }
      );
    });
  };

  /** Certificate-style frames scale + blur in */
  const revealFrames = () => {
    document.querySelectorAll('[data-reveal-frame]').forEach((el) => {
      gsap.fromTo(el,
        { opacity: 0, scale: 0.94, filter: 'blur(6px)' },
        {
          opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1.1, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true }
        }
      );
    });
  };

  /** Split hero title into chars and stagger them in like ink settling on paper */
  const splitHeroTitle = () => {
    const el = document.querySelector('[data-split-title]');
    if (!el || typeof SplitType === 'undefined') return;

    const split = new SplitType(el, { types: 'chars' });
    gsap.set(split.chars, { opacity: 0, y: 26, rotateX: -40 });
    gsap.to(split.chars, {
      opacity: 1, y: 0, rotateX: 0,
      duration: 0.7, ease: 'power3.out', stagger: 0.018,
      delay: 0.15
    });
  };

  /** Split paragraph/heading text into lines, reveal with mask + blur as they scroll in */
  const splitLines = () => {
    if (typeof SplitType === 'undefined') return;
    document.querySelectorAll('[data-split-lines]').forEach((el) => {
      const split = new SplitType(el, { types: 'lines' });
      gsap.set(split.lines, { opacity: 0, y: 22, filter: 'blur(4px)' });
      gsap.to(split.lines, {
        opacity: 1, y: 0, filter: 'blur(0px)',
        duration: 0.9, ease: 'power3.out', stagger: 0.08,
        scrollTrigger: { trigger: el, start: 'top 85%', once: true }
      });
    });
  };

  /** Brother enters from left, sister enters from right (hero) */
  const heroFigures = () => {
    const brother = document.querySelector('[data-hero-figure="brother"]');
    const sister = document.querySelector('[data-hero-figure="sister"]');
    const heart = document.querySelector('.hero__heart');
    if (!brother || !sister) return;

    gsap.timeline({ delay: 0.2 })
      .fromTo(brother, { x: -80, opacity: 0, rotation: -8 }, { x: 0, opacity: 1, rotation: 0, duration: 1, ease: 'power4.out' })
      .fromTo(sister, { x: 80, opacity: 0, rotation: 8 }, { x: 0, opacity: 1, rotation: 0, duration: 1, ease: 'power4.out' }, '<')
      .fromTo(heart, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(3)' }, '-=0.4');
  };

  /** Number count-up for stats blocks */
  const counters = () => {
    document.querySelectorAll('[data-count]').forEach((el) => {
      const target = parseFloat(el.getAttribute('data-count'));
      const counter = { val: 0 };
      gsap.to(counter, {
        val: target,
        duration: 1.4,
        ease: 'power2.out',
        onUpdate: () => { el.textContent = Math.round(counter.val); },
        scrollTrigger: { trigger: el, start: 'top 90%', once: true }
      });
    });
  };

  /** Section-alternating card entrances for the rights/promises/clauses grids */
  const cardGrids = () => {
    document.querySelectorAll('.grid-cards').forEach((grid) => {
      const cards = grid.querySelectorAll('.card, .clause-card');
      gsap.fromTo(cards,
        { opacity: 0, y: 40, scale: 0.96 },
        {
          opacity: 1, y: 0, scale: 1, duration: 0.7, ease: 'power3.out', stagger: 0.09,
          scrollTrigger: { trigger: grid, start: 'top 85%', once: true }
        }
      );
    });
  };

  /** Signature names "write" themselves in on scroll */
  const signatures = () => {
    document.querySelectorAll('[data-signature]').forEach((el) => {
      gsap.fromTo(el,
        { opacity: 0, x: -18, clipPath: 'inset(0 100% 0 0)' },
        {
          opacity: 1, x: 0, clipPath: 'inset(0 0% 0 0)', duration: 1.3, ease: 'power2.inOut',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true }
        }
      );
    });
  };

  /** 3D tilt for portraits + cards marked [data-tilt] */
  const tilts = () => {
    if (Utils.isTouchDevice()) return;
    document.querySelectorAll('[data-tilt]').forEach((el) => {
      const strength = 10;
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        gsap.to(el, {
          rotateY: px * strength,
          rotateX: -py * strength,
          duration: 0.5,
          ease: 'power2.out',
          transformPerspective: 800
        });
      });
      el.addEventListener('mouseleave', () => {
        gsap.to(el, { rotateX: 0, rotateY: 0, duration: 0.6, ease: 'power3.out' });
      });
    });
  };

  /** Navbar link underline sync is handled in navbar.js; here we just refresh
      ScrollTrigger after all layout-affecting reveals are wired up. */
  const refresh = () => {
    if (typeof ScrollTrigger !== 'undefined') {
      window.addEventListener('load', () => ScrollTrigger.refresh());
      setTimeout(() => ScrollTrigger.refresh(), 600);
    }
  };

  const init = () => {
    if (typeof gsap === 'undefined') return; // graceful no-op if CDN blocked

    registerPlugins();

    if (reduced()) {
      // Respect reduced motion: reveal everything statically, skip motion FX.
      document.querySelectorAll('[data-reveal], [data-reveal-frame]').forEach((el) => {
        el.style.opacity = 1;
      });
      counters();
      return;
    }

    revealBasics();
    revealFrames();
    splitHeroTitle();
    splitLines();
    heroFigures();
    counters();
    cardGrids();
    signatures();
    tilts();
    refresh();
  };

  return { init };
})();
