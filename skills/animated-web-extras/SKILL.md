---
name: animated-web-extras
description: Use when building animated websites that need touch slider carousels (Swiper), lightweight JSON/state-machine animations (LottieFiles / Rive), smooth scrolling (Lenis), or zero-config list transitions (AutoAnimate).
---

# Animated Web Libraries (Lenis, Swiper & LottieFiles)

Load this skill **only** when the user asks for an animated website, smooth scrolling, touch sliders/carousels, or Lottie vector animations. Always enforce the 8 mandatory website design standards (single primary accent, 3-tier type scale, `grid-cols-12`, `prefers-reduced-motion`).

## 1. Lenis Smooth Scroll (`lenis`)

- **Website:** https://www.lenis.dev/
- **Install:** `npm install lenis`
- **Next.js / React Root Setup:**
  ```tsx
  "use client";
  import { ReactLenis } from "lenis/react";
  import { useReducedMotion } from "motion/react";

  export function SmoothScroll({ children }: { children: React.ReactNode }) {
    const prefersReduced = useReducedMotion();
    if (prefersReduced) return <>{children}</>;
    return (
      <ReactLenis root options={{ lerp: 0.1, duration: 1.2, smoothWheel: true }}>
        {children}
      </ReactLenis>
    );
  }
  ```
- **Sync with GSAP ScrollTrigger (when using GSAP):** Drive Lenis from `gsap.ticker` (`autoRaf: false`) and call `lenis.on("scroll", ScrollTrigger.update)` + `gsap.ticker.lagSmoothing(0)` so scrubbed timelines and WebGL camera paths never drift or jitter.
- **Avoid Hijacking Modals/Drawers:** Add `data-lenis-prevent` on scrollable overlays, code blocks, and modals.

## 2. Swiper Touch Carousel (`swiper`)

- **Website:** https://swiperjs.com/
- **Install:** `npm install swiper`
- **Rules:**
  - Import only required modules (`Navigation`, `Pagination`, `Keyboard`, `A11y`) from `swiper/modules` and CSS (`swiper/css`).
  - Place inside a strict `col-span-12` grid slot; style controls/active pagination dots using the single primary accent color and `pulsoicon-react` arrows.
  - Enable `a11y={{ enabled: true }}` and `keyboard={{ enabled: true }}`; disable autoplay when `prefers-reduced-motion: reduce` is active, or provide an explicit pause control.

## 3. LottieFiles Lightweight Animations (`@lottiefiles/dotlottie-react`)

- **Website:** https://lottiefiles.com/
- **Install:** `npm install @lottiefiles/dotlottie-react` (preferred smaller `.lottie` format) or `lottie-react` for raw `.json`.
- **Rules:**
  - Lazy-load below-the-fold Lottie players (`dynamic(..., { ssr: false })`) inside fixed-aspect containers (`aspect-square` / explicit dimensions) so `CLS = 0`.
  - Respect `prefers-reduced-motion`: set `autoplay={!prefersReduced}` and freeze on a representative frame rather than looping continuously.
  - Never use Lottie as a replacement for an interactive 3D/WebGL hero centerpiece when WebGL is appropriate.

## 4. AutoAnimate Zero-Config List & Layout Transitions (`@formkit/auto-animate`)

- **Website:** https://auto-animate.formkit.com/
- **Install:** `npm install @formkit/auto-animate`
- **Best For:** Instant, zero-config smooth add/remove/reorder animations on filterable lists, accordions, tag chips, and table rows where a full Motion `AnimatePresence` / GSAP Flip setup is unnecessary.
- **React Usage:**
  ```tsx
  import { useAutoAnimate } from "@formkit/auto-animate/react";

  const [parent] = useAutoAnimate();
  return <ul ref={parent}>{items.map((item) => <li key={item.id}>{item.label}</li>)}</ul>;
  ```
- Respects `prefers-reduced-motion: reduce` automatically out of the box.
