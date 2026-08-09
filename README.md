# The Official Brother–Sister Lifetime Agreement

A cinematic, interactive single-page experience presenting a "legal certificate"
of sibling love — built with vanilla HTML/CSS/JS, GSAP, ScrollTrigger, Lenis,
and SplitType. No frameworks, no build step.

## ⚠️ Read this first

The original brief referenced an attached poster image as the design source,
but no image file was actually included with the request — only the text
brief. Everything here (copy, palette, layout, and the wax-seal signature
element) was built directly from the brief's written spec: the color palette,
type system, and 15-section outline. All portraits, seals, ribbons, and
flowers are hand-built inline SVG, so the site has zero broken image
references and needs no external art files to run.

Two libraries named in the original tech list were intentionally swapped for
more reliable equivalents so the project works out of the box with no missing
assets:

- **Three.js** → replaced with lightweight DOM/CSS particle layers
  (`js/particles.js`): petals, sparkles, fireflies, light rays. Visually
  matches the "subtle background effects" brief without the payload, GPU
  cost, or WebGL context risk of a 3D scene for what is essentially ambient
  dressing.
- **Lottie** → replaced with GSAP-driven SVG/CSS animation (paper unfold,
  seal stamp, heartbeat) since no `.json` Lottie files were supplied.

## Quick start

No build tools required — it's static HTML/CSS/JS.

```bash
# from the project folder
python3 -m http.server 8000
# then open http://localhost:8000
```

Or just double-click `index.html` (some browsers restrict `fetch`/modules from
`file://`, but this project uses plain `<script>` tags and CDN links, so it
works either way).

Requires an internet connection on first load for the CDN libraries (GSAP,
ScrollTrigger, Lenis, SplitType) and Google Fonts. To self-host, download
those into `assets/` and swap the `<script src>` / `<link href>` URLs in
`index.html`.

## Structure

```
project/
├── index.html              All 15 sections, semantic HTML, ARIA labels
├── css/
│   ├── variables.css        Design tokens (color, type, spacing, motion)
│   ├── reset.css            Modern CSS reset + reduced-motion query
│   ├── typography.css       Type scale & text utility classes
│   ├── layout.css           Grid/section/frame structural classes
│   ├── components.css       Navbar, buttons, cards, cursor, loader, seal…
│   ├── animations.css       Keyframes for ambient/continuous motion
│   ├── responsive.css       Breakpoint refinements
│   └── style.css            Aggregator (@imports everything in order)
├── js/
│   ├── utils.js             Shared helpers (lerp, debounce, date/ID gen…)
│   ├── loader.js             Loading screen sequence
│   ├── cursor.js             Custom cursor, magnetic buttons, ripple
│   ├── navbar.js              Scroll state, mobile menu, active link
│   ├── scroll.js              Lenis + ScrollTrigger sync, progress bar
│   ├── particles.js           Petals / sparkles / fireflies / light rays
│   ├── signature.js           Cert ID/date, wax-seal press interaction
│   ├── gsap.js                 All ScrollTrigger reveals, split-text, tilt
│   └── main.js                 Boot order / init orchestration
└── assets/                    Empty folders ready for real photos/audio
    ├── images/  ├── icons/  ├── textures/  ├── audio/  ├── fonts/
```

## Sections (in order)

1. Loading Screen — paper unfolds, title "writes" itself, wax seal stamps
2. Hero — split entrance (brother from left, sister from right), heartbeat, ambient particles
3. Certificate Introduction — certificate number, issue date, formal opening
4. Preamble — drop-cap opening statement
5. Brother Section — portrait, traits, animated stat counters
6. Sister Section — portrait, traits, animated stat counters
7. Declaration — joint statement
8. Rights of the Sister — 6 clause cards
9. Brother's Promises — 6 icon cards
10. Cute & Funny Clauses — expandable `<details>` clause list
11. Lifetime Prayer — full-bleed gradient panel with ambient sparkles
12. Final Declaration — closing statement
13. Signatures — reveal-on-scroll signature "writing" animation
14. Lifetime Seal — interactive press-to-seal wax seal with a confetti burst
15. Footer — closing credits & quick links

## Customizing the names

The brother/sister placeholder names ("Zayan" and "Amal") are used in eight
places. Search `index.html` for `data-brother-name` and `data-sister-name`
and edit the text inside those spans — everything else (initials on the
wax seal, signature block) updates automatically via `js/signature.js`.

## Accessibility

- Semantic landmarks (`header`, `main`, `footer`, `nav`, `section[aria-label]`)
- Skip-to-content link
- Visible focus states on all interactive elements
- `prefers-reduced-motion` is respected globally: the loader, ambient
  particles, cursor, and scroll animations all degrade to a static,
  fully-readable layout with content visible immediately
- Decorative SVGs are `aria-hidden`; meaningful ones carry `aria-label`
- Cursor UI is automatically disabled on touch/coarse-pointer devices

## Performance notes

- All decorative art is inline SVG (no image requests, no layout shift)
- Particles are capped in count and skipped entirely under reduced-motion
- GSAP `ScrollTrigger.refresh()` is called after load and once more shortly
  after, to correct for any late web-font layout shifts
- A 6-second safety timeout guarantees the loader never permanently blocks
  the page if a CDN script fails to load

## Browser support

Latest two versions of Chrome, Firefox, Safari, Edge. Uses `clamp()`,
`backdrop-filter`, `aspect-ratio`, and CSS custom properties — no IE11
support.
