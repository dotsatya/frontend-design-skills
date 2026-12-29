---
name: frontend-design
description: Use when creating, designing, or redesigning any website, landing page, web UI, or Three.js / React Three Fiber 3D WebGL scene, or when tempted to use multiple hero buttons, non-12-column grids, extra font sizes, secondary accents, or flat boxy 3D placeholders.
---

# Frontend Design & 3D WebGL Standards (Anti-Generic Default)

Every website, landing page, and 3D WebGL scene must ship with deliberate craft, never generic AI layouts or boxy low-poly placeholders. Violating the letter of any rule below violates its spirit. Apply all standards by default unless the user explicitly opts out.

## The 8 Mandatory Website & Landing Page Principles

1. **Visual Hierarchy:** One dominant `<h1>` headline and **one primary CTA** per hero. Eliminate visual clutter, eyebrow-pill stacks, stat strips, and competing secondary buttons in the hero.
2. **12-Column Grid:** Enforce a strict 12-column grid (`grid-cols-12` / `subgrid`) with consistent spacing rhythm across **all** breakpoints (`col-span-12`, `md:col-span-6`, `lg:col-span-4`, etc.). Never switch to standalone `grid-cols-3` or `grid-cols-5` containers.
3. **Type Scale:** Restrict typography strictly to a clean **3-tier scale** via semantic tokens: **Display/Heading**, **Body**, and **Label/Meta**. Do not introduce intermediate arbitrary font sizes.
4. **One Accent Color:** Use **one single primary accent color** across the entire site. Keep all surrounding surfaces, borders, dividers, and secondary text neutral and quiet.
5. **WebGL / Interactive Hero:** Where appropriate, build an interactive **3D/WebGL** (Three.js / React Three Fiber / GLSL shader / `@react-bits` WebGL) or high-craft interactive visual centerpiece in the hero instead of static boxes or plain gradient blobs.
6. **Staggered Reveal:** Implement **staggered entrance animations** (letter-by-letter, word-by-word, or element-by-element via `@motion-primitives/text-effect`, Motion `staggerChildren`, or GSAP `SplitText`/staggers) for headings and key content—never reveal headlines or groups as a flat single block.
7. **Scroll-Linked Motion:** Bind meaningful visual transitions (lighting shifts, parallax depth, scale/clip/section morphs) directly to **scroll progress** with **GSAP ScrollTrigger** (`scrub`) or **Framer Motion** (`useScroll` + `useTransform`). Plain `whileInView` fades alone do not satisfy this rule.
8. **Micro-Interactions:** Give **every button, card, and link** tactile hover and active feedback (magnetic pull, light sweep/sheen, scale detent, underline sweep, or crisp state transition), respecting `prefers-reduced-motion` and accessible `focus-visible` rings.

## The 8 Mandatory 3D / WebGL Rendering Principles (Three.js / R3F)

1. **Procedural Geometry:** Sculpt curved, detailed meshes mathematically in code (`ExtrudeGeometry`, `LatheGeometry`, `TubeGeometry`, `CatmullRomCurve3`, vertex displacement, bevels) instead of raw box/cylinder primitives.
2. **PBR Materials:** Use `MeshPhysicalMaterial` / `MeshStandardMaterial` with proper roughness, metalness, clearcoat, glass transmission, and chrome/IBL reflections.
3. **GPU Instancing:** Use `InstancedMesh` for any repeated environment elements (trees, grass, rocks, particles, props) to maintain 60fps.
4. **Procedural Textures:** Generate surface detail (roads, gravel, noise, roughness/normal maps) procedurally via shaders, `DataTexture`, or `CanvasTexture` instead of flat colors.
5. **Shadow Mapping:** Enable soft shadow maps (`PCFShadowMap` / `shadows="percentage"`) with directional lighting angled for natural, grounded shadows.
6. **Depth of Field:** Apply subtle post-processing Depth of Field (`<DepthOfField>` / `BokehPass`) so the primary 3D subject stays sharp while the background falls off softly.
7. **Scroll Animation:** Choreograph camera paths **and** 3D object reveals/assemblies tied smoothly to scroll progress (via refs in `useFrame`, zero per-frame React state).
8. **Emissive Materials:** Use `emissive` properties (paired with subtle bloom when appropriate) for lamps, headlights, screens, and glowing accents.

## Anti-Rationalization Table

| Excuse | Reality |
| --- | --- |
| "Users expect a secondary 'Watch demo' button in the hero" | Hero has **1** primary CTA only. Move secondary links to nav/footer or downstream sections. |
| "Three-column pricing/cards need `md:grid-cols-3`" | Use `grid-cols-12` across all breakpoints with `col-span-12 md:col-span-4`. |
| "I need 6–8 font steps for visual separation" | Hierarchy comes from weight, tracking, spacing, and contrast within **3 tiers**. |
| "Adding a second accent improves status/badges" | Keep **1** primary accent color; express secondary states via neutral tint/weight/iconography. |
| "Simple `whileInView` fades are cleaner than scroll scrubbing" | Bind real transitions (lighting, parallax, section morphs) to scroll progress (`ScrollTrigger` / `useScroll`). |
| "Non-clickable cards shouldn't respond to hover" | Every button, card, and link needs tactile hover/active feedback. |
| "Box/cylinder primitives are good enough for 3D props" | Sculpt curved, beveled, mathematical procedural meshes; no boxy placeholders. |
| "Depth of Field is too heavy or unnecessary" | Use subtle post-processing Depth of Field to keep the hero subject sharp and background soft. |
| "Camera spline alone covers scroll animation" | Choreograph both camera paths **and** 3D object reveals/assemblies on scroll. |

## Pre-Delivery Gate
- **Web:** `1` hero CTA | `grid-cols-12` on every breakpoint | `3` type tiers | `1` accent color | interactive/WebGL hero | staggered reveals | scroll-progress transitions | tactile hover + active feedback on every button, card, and link.
- **3D/WebGL:** Sculpted procedural geometry | PBR (roughness, metalness, clearcoat, transmission, chrome) | `InstancedMesh` repetition | procedural shader/canvas textures | soft directional shadows | Depth of Field | scroll-linked camera + object reveals/assemblies | emissive + subtle bloom.
