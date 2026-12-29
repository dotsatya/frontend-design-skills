---
name: frontend-design
description: Use when creating, designing, or redesigning any website, landing page, or web UI, or when tempted to add multiple hero buttons, non-12-column grids, extra font sizes, secondary accent colors, or static box heroes.
---

# Frontend Design Standards (Anti-Generic Default)

Every website and landing page must ship with deliberate craft, never generic AI SaaS layouts. Violating the letter of any rule below (e.g., adding "just one" secondary hero button or an extra font tier) violates its spirit. Apply all 8 standards by default unless the user explicitly opts out.

## The 8 Mandatory Design Principles

1. **Visual Hierarchy:** One dominant `<h1>` headline and **one primary CTA** per hero. Eliminate visual clutter, eyebrow-pill stacks, stat strips, and competing secondary buttons in the hero.
2. **12-Column Grid:** Enforce a strict 12-column grid (`grid-cols-12` / `subgrid`) with consistent spacing rhythm across **all** breakpoints (`col-span-12`, `md:col-span-6`, `lg:col-span-4`, etc.). Never switch to standalone `grid-cols-3` or `grid-cols-5` containers.
3. **Type Scale:** Restrict typography strictly to a clean **3-tier scale** via semantic tokens:
   - **Display / Heading** (titles & section headings)
   - **Body** (prose & primary copy)
   - **Label / Meta** (UI controls, tags, captions)
   Do not introduce intermediate arbitrary font sizes.
4. **One Accent Color:** Use **one single primary accent color** across the entire site. Keep all surrounding surfaces, borders, dividers, and secondary text neutral and quiet.
5. **WebGL / Interactive Hero:** Where appropriate, build an interactive **3D/WebGL** (Three.js / React Three Fiber / GLSL shader / `@react-bits` WebGL) or high-craft interactive centerpiece in the hero instead of static boxes or plain gradient blobs.
6. **Staggered Reveal:** Implement **staggered entrance animations** (letter-by-letter, word-by-word, or element-by-element via `@motion-primitives/text-effect`, Motion `staggerChildren`, or GSAP `SplitText`/staggers) for headings and key content—never reveal headlines or groups as a flat single block.
7. **Scroll-Linked Motion:** Bind meaningful visual transitions (lighting shifts, parallax depth, scale/clip/section morphs) directly to **scroll progress** with **GSAP ScrollTrigger** (`scrub`) or **Framer Motion** (`useScroll` + `useTransform`). Plain `whileInView` fades alone do not satisfy this rule.
8. **Micro-Interactions:** Give **every button, card, and link** tactile hover and active feedback (magnetic pull, light sweep/sheen, scale detent, underline sweep, or crisp state transition), respecting `prefers-reduced-motion` and accessible `focus-visible` rings.

## Anti-Rationalization Table

| Excuse | Reality |
| --- | --- |
| "Users expect a secondary 'Watch demo' button in the hero" | Hero has **1** primary CTA only. Move secondary links to nav/footer or downstream sections. |
| "Three-column pricing/cards need `md:grid-cols-3`" | Use `grid-cols-12` across all breakpoints with `col-span-12 md:col-span-4`. |
| "I need 6–8 font steps for visual separation" | Hierarchy comes from weight, tracking, spacing, and contrast within **3 tiers** (Display/Heading, Body, Label/Meta). |
| "Adding a second accent improves status/badges" | Keep **1** primary accent color; express secondary states via neutral tint/weight/iconography. |
| "WebGL is overkill; a static mockup box is faster" | Where appropriate, deliver a real interactive 3D/WebGL or high-craft centerpiece, never static boxes. |
| "Simple `whileInView` fades are cleaner than scroll scrubbing" | Bind real transitions (lighting, parallax, section morphs) to scroll progress (`ScrollTrigger` / `useScroll`). |
| "Non-clickable cards shouldn't respond to hover" | Every button, card, and link needs tactile hover/active feedback (light sweep, subtle border/surface shift, or micro-scale). |

## Pre-Delivery Gate
Verify before finishing: `1` hero CTA | `grid-cols-12` on every breakpoint | `3` type tiers | `1` accent color | interactive/WebGL hero centerpiece | staggered heading/content reveals | scroll-progress transitions | tactile hover + active feedback on every button, card, and link.
