/* ==========================================================================
   CURSOR — glowing heart cursor, trail, magnetic buttons
   ========================================================================== */

const Cursor = (() => {

  let cursor, dot;
  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;
  let dotX = 0, dotY = 0;

  const init = () => {
    cursor = document.getElementById('cursor');
    dot = document.getElementById('cursorDot');
    if (!cursor || !dot || Utils.isTouchDevice()) return;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    // Smoothly trail the cursor for an organic "glowing heart" feel
    const raf = () => {
      cursorX = Utils.lerp(cursorX, mouseX, 0.16);
      cursorY = Utils.lerp(cursorY, mouseY, 0.16);
      dotX = Utils.lerp(dotX, mouseX, 0.4);
      dotY = Utils.lerp(dotY, mouseY, 0.4);

      cursor.style.transform = `translate(${cursorX}px, ${cursorY}px) translate(-50%, -50%)`;
      dot.style.transform = `translate(${dotX}px, ${dotY}px) translate(-50%, -50%)`;

      requestAnimationFrame(raf);
    };
    raf();

    // Hover states — grow + intensify on interactive elements
    const hoverables = document.querySelectorAll('a, button, [data-tilt], summary, [role="button"]');
    hoverables.forEach((el) => {
      el.addEventListener('mouseenter', () => {
        cursor.classList.add('is-hover');
        gsapSafeScale(cursor, 1.8);
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('is-hover');
        gsapSafeScale(cursor, 1);
      });
    });

    initMagnetic();
    initRipple();
  };

  const gsapSafeScale = (el, scale) => {
    if (typeof gsap !== 'undefined') {
      gsap.to(el, { scale, duration: 0.35, ease: 'power2.out' });
    } else {
      el.style.transform += ` scale(${scale})`;
    }
  };

  /** Magnetic pull effect for elements marked [data-magnetic] */
  const initMagnetic = () => {
    document.querySelectorAll('[data-magnetic]').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const relX = e.clientX - rect.left - rect.width / 2;
        const relY = e.clientY - rect.top - rect.height / 2;
        if (typeof gsap !== 'undefined') {
          gsap.to(el, { x: relX * 0.35, y: relY * 0.45, duration: 0.4, ease: 'power2.out' });
        }
      });
      el.addEventListener('mouseleave', () => {
        if (typeof gsap !== 'undefined') {
          gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' });
        }
      });
    });
  };

  /** Ripple effect on buttons */
  const initRipple = () => {
    document.querySelectorAll('.btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const rect = btn.getBoundingClientRect();
        const ripple = document.createElement('span');
        ripple.className = 'btn__ripple';
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = `${size}px`;
        ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
        ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
        btn.appendChild(ripple);
        setTimeout(() => ripple.remove(), 750);
      });
    });
  };

  return { init };
})();
