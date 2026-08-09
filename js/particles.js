/* ==========================================================================
   PARTICLES — floating petals, sparkles, fireflies, light rays, clouds
   Pure DOM/CSS particles (no canvas) for reliability and easy theming.
   ========================================================================== */

const Particles = (() => {

  const petalSVG = (color) => `
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
      <path d="M13 2C18 6 24 9 24 14c0 6-5 10-11 10S2 20 2 14C2 9 8 6 13 2Z" fill="${color}" opacity="0.75"/>
    </svg>`;

  /** Populate a container with floating petals */
  const spawnPetals = (container, count = 14) => {
    if (!container) return;
    const colors = ['#FF4D88', '#FFB4CE', '#D6A84F'];
    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.className = 'petal';
      el.style.left = `${Utils.rand(0, 100)}%`;
      el.style.setProperty('--drift-x', `${Utils.rand(-60, 60)}px`);
      el.style.width = el.style.height = `${Utils.rand(14, 26)}px`;
      el.style.animationDuration = `${Utils.rand(10, 20)}s`;
      el.style.animationDelay = `${Utils.rand(0, 14)}s`;
      el.innerHTML = petalSVG(colors[i % colors.length]);
      container.appendChild(el);
    }
  };

  /** Populate a container with twinkling sparkles */
  const spawnSparkles = (container, count = 24) => {
    if (!container) return;
    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.className = 'sparkle';
      const size = Utils.rand(2, 4);
      el.style.width = `${size}px`;
      el.style.height = `${size}px`;
      el.style.left = `${Utils.rand(0, 100)}%`;
      el.style.top = `${Utils.rand(0, 100)}%`;
      el.style.animationDuration = `${Utils.rand(2, 5)}s`;
      el.style.animationDelay = `${Utils.rand(0, 5)}s`;
      container.appendChild(el);
    }
  };

  /** Populate a container with softly drifting fireflies (used sparingly) */
  const spawnFireflies = (container, count = 8) => {
    if (!container) return;
    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.className = 'firefly';
      const size = Utils.rand(3, 6);
      el.style.width = `${size}px`;
      el.style.height = `${size}px`;
      el.style.left = `${Utils.rand(0, 100)}%`;
      el.style.top = `${Utils.rand(0, 100)}%`;
      el.style.animationDuration = `${Utils.rand(3, 6)}s, ${Utils.rand(6, 10)}s`;
      el.style.animationDelay = `${Utils.rand(0, 5)}s`;
      container.appendChild(el);
    }
  };

  /** Add soft light rays behind the hero */
  const spawnLightRays = (container, count = 3) => {
    if (!container) return;
    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.className = 'light-ray';
      el.style.left = `${20 + i * 30}%`;
      el.style.top = '-10%';
      el.style.width = '2px';
      el.style.height = '70%';
      el.style.background = 'linear-gradient(180deg, rgba(214,168,79,0.35), transparent)';
      el.style.animationDelay = `${i * 1.4}s`;
      container.appendChild(el);
    }
  };

  const init = () => {
    if (Utils.prefersReducedMotion()) return; // respect reduced motion — ambient FX skipped

    const heroLayer = document.getElementById('heroParticles');
    if (heroLayer) {
      spawnLightRays(heroLayer, 3);
      spawnPetals(heroLayer, 10);
      spawnSparkles(heroLayer, 18);
    }

    const prayerLayer = document.getElementById('prayerStars');
    if (prayerLayer) {
      spawnSparkles(prayerLayer, 30);
      spawnFireflies(prayerLayer, 6);
    }
  };

  return { init, spawnPetals, spawnSparkles, spawnFireflies, spawnLightRays };
})();
