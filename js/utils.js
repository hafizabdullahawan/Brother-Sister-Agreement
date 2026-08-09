/* ==========================================================================
   UTILS — shared helper functions
   Exposes a single global `Utils` object to keep the project dependency-free.
   ========================================================================== */

const Utils = (() => {

  /** Clamp a number between min and max */
  const clamp = (val, min, max) => Math.min(Math.max(val, min), max);

  /** Linear interpolation */
  const lerp = (a, b, t) => a + (b - a) * t;

  /** Random float between min/max */
  const rand = (min, max) => Math.random() * (max - min) + min;

  /** Random int between min/max inclusive */
  const randInt = (min, max) => Math.floor(rand(min, max + 1));

  /** Debounce */
  const debounce = (fn, wait = 150) => {
    let t;
    return (...args) => {
      clearTimeout(t);
      t = setTimeout(() => fn(...args), wait);
    };
  };

  /** Does the user prefer reduced motion? */
  const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /** Is this a touch / coarse pointer device? */
  const isTouchDevice = () =>
    window.matchMedia('(hover: none), (pointer: coarse)').matches;

  /** Format today's date, e.g. "21 July 2026" */
  const formatDate = (date = new Date()) => {
    const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
  };

  /** Generate a stable-looking certificate ID for this browser session */
  const generateCertId = () => {
    const stored = sessionStorage.getItem('bsla_cert_id');
    if (stored) return stored;
    const num = randInt(100000, 999999);
    const id = `BS-${num}`;
    try { sessionStorage.setItem('bsla_cert_id', id); } catch (e) { /* storage unavailable */ }
    return id;
  };

  /** Fire a callback once, on either DOMContentLoaded or immediately if already ready */
  const onReady = (fn) => {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  };

  /** Dispatch a custom event on document */
  const emit = (name, detail = {}) => {
    document.dispatchEvent(new CustomEvent(name, { detail }));
  };

  return {
    clamp, lerp, rand, randInt, debounce,
    prefersReducedMotion, isTouchDevice,
    formatDate, generateCertId, onReady, emit
  };

})();
