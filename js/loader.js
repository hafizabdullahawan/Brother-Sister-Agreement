/* ==========================================================================
   LOADER — paper unfold, feather-written title, wax seal stamp
   ========================================================================== */

const Loader = (() => {

  const init = () => {
    const loader   = document.getElementById('loader');
    const paper    = document.getElementById('loaderPaper');
    const title    = document.getElementById('loaderTitle');
    const seal     = document.getElementById('loaderSeal');
    const bar      = document.getElementById('loaderBar');
    const percent  = document.getElementById('loaderPercent');

    if (!loader) { Utils.emit('app:loaded'); return; }

    const reduced = Utils.prefersReducedMotion();

    // Fake but believable progress, resolved once the window actually loads.
    const progress = { value: 0 };
    let windowLoaded = false;
    window.addEventListener('load', () => { windowLoaded = true; });

    const updatePercent = () => {
      const v = Math.round(progress.value);
      percent.textContent = `${v}%`;
      bar.style.width = `${v}%`;
    };

    if (reduced || typeof gsap === 'undefined') {
      // No-motion fallback: just remove loader shortly after ready.
      loader.style.display = 'none';
      Utils.emit('app:loaded');
      return;
    }

    const tl = gsap.timeline({
      defaults: { ease: 'power3.out' },
      onComplete: finish
    });

    // Animate the fake progress counter
    gsap.to(progress, {
      value: 92,
      duration: 2.1,
      ease: 'power1.inOut',
      onUpdate: updatePercent
    });

    tl.to(paper, { scaleY: 1, duration: 0.9, ease: 'power4.out' })
      .to(title, { opacity: 1, duration: 0.6, ease: 'power2.out' }, '-=0.25')
      // "feather writes" the title via a soft letter-spacing settle
      .fromTo(title, { letterSpacing: '0.4em' }, { letterSpacing: '0.02em', duration: 1.1, ease: 'power2.out' }, '<')
      .to(seal, { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: 'back.out(2.2)' }, '-=0.3')
      .to(seal, { scale: 0.92, duration: 0.15, yoyo: true, repeat: 1, ease: 'power1.inOut' }) // stamp thump
      .to({}, { duration: 0.35 }); // brief hold

    function finish() {
      const waitForLoad = () => {
        if (!windowLoaded) { setTimeout(waitForLoad, 60); return; }
        gsap.to(progress, {
          value: 100, duration: 0.3, onUpdate: updatePercent,
          onComplete: () => {
            gsap.to([paper, percent, bar.parentElement], {
              opacity: 0, y: -16, duration: 0.5, ease: 'power2.in', stagger: 0.03,
              onComplete: () => {
                loader.style.pointerEvents = 'none';
                gsap.to(loader, {
                  opacity: 0, duration: 0.5, ease: 'power2.inOut',
                  onComplete: () => {
                    loader.style.display = 'none';
                    Utils.emit('app:loaded');
                  }
                });
              }
            });
          }
        });
      };
      waitForLoad();
    }
  };

  return { init };
})();
