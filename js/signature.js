/* ==========================================================================
   SIGNATURE — certificate metadata, wax seal press-to-seal interaction
   ========================================================================== */

const Signature = (() => {

  const populateMeta = () => {
    const certId = Utils.generateCertId();
    const today = Utils.formatDate();

    document.querySelectorAll('[data-cert-id]').forEach((el) => el.textContent = certId);
    document.querySelectorAll('[data-cert-id-2]').forEach((el) => el.textContent = certId);
    document.querySelectorAll('[data-cert-date]').forEach((el) => el.textContent = today);
    document.querySelectorAll('[data-cert-date-3]').forEach((el) => el.textContent = today);
    document.querySelectorAll('[data-cert-date-2]').forEach((el) => {
      el.textContent = `Signed on ${today}, and every day after.`;
    });

    const brotherName = document.querySelector('[data-brother-name]')?.textContent.trim() || 'Brother';
    const sisterName = document.querySelector('[data-sister-name]')?.textContent.trim() || 'Sister';
    document.querySelectorAll('[data-brother-initial]').forEach((el) => el.textContent = brotherName.charAt(0));
    document.querySelectorAll('[data-sister-initial]').forEach((el) => el.textContent = sisterName.charAt(0));
  };

  /** Small confetti/petal burst using DOM nodes + GSAP, respecting reduced motion */
  const burst = (originEl) => {
    if (Utils.prefersReducedMotion() || typeof gsap === 'undefined') return;
    const rect = originEl.getBoundingClientRect();
    const colors = ['#FF4D88', '#D6A84F', '#21409A', '#FFB4CE'];
    const layer = document.createElement('div');
    layer.style.position = 'fixed';
    layer.style.left = '0';
    layer.style.top = '0';
    layer.style.width = '100%';
    layer.style.height = '100%';
    layer.style.pointerEvents = 'none';
    layer.style.zIndex = '950';
    document.body.appendChild(layer);

    const originX = rect.left + rect.width / 2;
    const originY = rect.top + rect.height / 2;

    for (let i = 0; i < 26; i++) {
      const p = document.createElement('span');
      const size = Utils.rand(6, 12);
      p.style.position = 'absolute';
      p.style.left = `${originX}px`;
      p.style.top = `${originY}px`;
      p.style.width = `${size}px`;
      p.style.height = `${size}px`;
      p.style.borderRadius = Math.random() > 0.5 ? '50%' : '3px';
      p.style.background = colors[i % colors.length];
      layer.appendChild(p);

      gsap.to(p, {
        x: Utils.rand(-220, 220),
        y: Utils.rand(-260, 60),
        rotation: Utils.rand(-180, 180),
        opacity: 0,
        duration: Utils.rand(0.9, 1.6),
        ease: 'power2.out',
        onComplete: () => p.remove()
      });
    }

    setTimeout(() => layer.remove(), 2000);
  };

  const initSeal = () => {
    const seal = document.getElementById('waxSeal');
    const caption = document.getElementById('sealCaption');
    const sealId = document.getElementById('sealId');
    if (!seal) return;

    let sealed = false;

    const press = () => {
      if (sealed) return;
      sealed = true;
      seal.classList.add('is-sealed');
      seal.setAttribute('aria-pressed', 'true');

      if (typeof gsap !== 'undefined' && !Utils.prefersReducedMotion()) {
        const body = seal.querySelector('.seal__body');
        gsap.timeline()
          .to(body, { scale: 0.82, duration: 0.12, ease: 'power2.in' })
          .to(body, { scale: 1.08, duration: 0.28, ease: 'back.out(3)' })
          .to(body, { scale: 1, duration: 0.22, ease: 'power2.out' });
      }

      if (caption) caption.textContent = 'Sealed for life. No refunds, no returns.';
      if (sealId) {
        gsap && !Utils.prefersReducedMotion()
          ? gsap.to(sealId, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' })
          : sealId.style.opacity = 1;
      }

      burst(seal);
    };

    seal.addEventListener('click', press);
    seal.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        press();
      }
    });
  };

  const init = () => {
    populateMeta();
    initSeal();
  };

  return { init };
})();
