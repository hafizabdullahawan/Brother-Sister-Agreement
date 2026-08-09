/* ==========================================================================
   MAIN — app bootstrap & init order
   ========================================================================== */

(function () {

  // Footer year
  Utils.onReady(() => {
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Kick off the loading sequence as soon as the DOM is ready.
    Loader.init();
  });

  // Once the loader sequence finishes, boot the rest of the experience.
  document.addEventListener('app:loaded', () => {
    Cursor.init();
    Navbar.init();
    ScrollManager.init();
    Particles.init();
    Signature.init();
    GsapAnimations.init();
  });

  // Safety net: if something goes wrong and 'app:loaded' never fires
  // (e.g. a CDN script failed to load), force-init after 6s so the
  // page is never stuck behind the loader.
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader && loader.style.display !== 'none') {
      loader.style.display = 'none';
      Utils.emit('app:loaded');
    }
  }, 6000);

})();
