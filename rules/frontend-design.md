---
trigger: always_on
description: Frontend design & Next.js / React stack rule — mandatory anti-generic design standards, auto-setup, and always-on frontend/website skills.
---

# Frontend Design Standards, Default Next.js Stack & Skills Rules

Whenever creating, designing, redesigning, animating, auditing, testing, or improving any website, landing page, or Next.js / React web application:

## 1. Mandatory Website & Landing Page Design Standards (Non-Negotiable Default)
**NEVER generate generic AI layouts** (no dual-CTA hero rows, no eyebrow-pill + stat-bar clichés, no generic SaaS card grids, no rainbow accents, no static placeholder boxes, no flat fade-only pages). Apply all **8 principles** below by default on every website or landing page unless the user explicitly overrides a principle for a specific project. Violating the letter (e.g., adding "just one" secondary hero button, extra font size, or a second accent hue) violates the rule. These standards supersede softer defaults in any downstream skill.

1. **Visual Hierarchy:** Prioritize **one dominant headline** (`<h1>`) and **one primary CTA** per hero. Eliminate visual clutter, competing hero buttons, eyebrow pills, and redundant chrome.
2. **12-Column Grid:** Enforce strict **12-column grid alignment** (`grid-cols-12` / `subgrid`) and consistent spacing rhythm across **all breakpoints** (mobile through desktop—map every column placement to 12-column spans instead of switching to unrelated `grid-cols-3`/`grid-cols-5` grids).
3. **Type Scale:** Restrict typography strictly to a clean **3-tier scale**—**(1) Display/Heading**, **(2) Body**, **(3) Label/Meta**—via semantic tokens/classes instead of arbitrary font sizes (do not invent 6–9 intermediate sizes).
4. **One Accent Color:** Use **a single primary accent color** across the interface. Keep all surrounding surfaces, borders, dividers, and secondary text **neutral and quiet** (no secondary marketing accent colors or multi-hue gradients).
5. **WebGL / Interactive Hero:** Where appropriate, build an **interactive 3D/WebGL** (Three.js / React Three Fiber / custom shader / `@react-bits` WebGL) or high-craft interactive visual centerpiece in the hero instead of static boxes, flat mockups, or plain CSS gradient blobs.
6. **Staggered Reveal:** Implement **staggered entrance animations** (letter-by-letter, word-by-word, or element-by-element via `@motion-primitives/text-effect`, Motion `staggerChildren`, or GSAP `SplitText`/staggers) for headings and key content—never reveal an entire headline or card collection as one flat block.
7. **Scroll-Linked Motion:** Bind meaningful visual transitions (**lighting shifts, parallax, scale/clip/section morphs**) directly to **scroll progress** using **GSAP ScrollTrigger** (`scrub`) or **Framer Motion** (`useScroll` + `useTransform`), not just static `whileInView` fades.
8. **Micro-Interactions:** Ensure **every button, card, and link** has tactile hover and active feedback (**magnetic pull, light sweep/sheen, scale detent, underline sweep, or state transition**), gated cleanly with `prefers-reduced-motion` support and accessible `focus-visible` states.

### Pre-Delivery Anti-Generic Gate
Before delivering any website or landing page, verify:
- [ ] Hero contains **1** dominant headline and **1** primary CTA (zero secondary hero buttons).
- [ ] Layout uses strict **12-column** grid alignment across every breakpoint.
- [ ] All text uses strictly the **3-tier** type scale (Display/Heading, Body, Label/Meta).
- [ ] Palette uses **1** primary accent color; all surfaces, borders, and secondary text are neutral/quiet.
- [ ] Hero uses an interactive 3D/WebGL or high-craft centerpiece (where appropriate), not static boxes.
- [ ] Headings and key content animate with staggered reveals (letter/word/element).
- [ ] Meaningful transitions are bound to scroll progress (`ScrollTrigger` or `useScroll`/`useTransform`).
- [ ] Every button, card, and link has tactile hover + active feedback.

## 1B. Mandatory App Development & Floating Glass UI Standards (Web, SaaS, Mobile & Desktop Apps)
Whenever building any **application UI** (dashboard, SaaS app, mobile/desktop web app, or workspace), apply these **5 principles** by default:

1. **Visual Hierarchy:** Establish clear focal weight, high-contrast primary actions, and quiet secondary metadata in every view.
2. **8-Point Grid System:** Enforce an **8-point spacing scale** (`4px/8px` micro-steps, `8px, 16px, 24px, 32px, 48px, 64px` rhythm) for all padding, gaps, margins, and card spacing.
3. **Limited 4-Size Font Scale:** Restrict app UI typography to **at most 4 font sizes** (e.g., **View Title**, **Card/Section Heading**, **Body/Control**, **Caption/Meta**) for effortless visual scanning.
4. **Layered Floating Glass Effect:** Style cards, panels, and floating UI elements with **layered glassmorphism** (`backdrop-filter: blur(...)`, translucent surface fill, crisp `1px` specular inner highlight border, and soft multi-layered elevation shadows) so every card and detail visibly floats above the background.
5. **Ambient Background Light:** Place subtle, diffused **ambient light glows / radial gradients** behind the app background so floating glass cards catch depth and feel premium without distracting from foreground content.

### High-Craft Micro-Interactions & Transitions Catalog (Apply Whenever Relevant UI Patterns Appear)
When building interactive UI, dashboards, forms, media, or product sections, use these **10 High-Craft Micro-Interactions** and **10 High-Craft Transitions** instead of flat static swaps:

**10 High-Craft Micro-Interactions:**
1. **Search expand** — Compact search icon/pill smoothly expanding into a full input with focused width & icon transition.
2. **Skeleton handoff** — Shimmering skeleton placeholders crossfading/morphing cleanly into real loaded content without layout jump.
3. **Tab pill glide** — Shared-element sliding active pill (`layoutId` / FLIP) gliding smoothly across tab triggers.
4. **Toggle squash** — Tactile squash-and-stretch spring detent on switches and toggles.
5. **Origin-aware menu** — Popovers and dropdowns scaling/fading from their exact trigger anchor (`transform-origin` at the button corner).
6. **Magnetic button** — Subtle cursor-attracted pull on primary buttons/CTAs with inner label micro-parallax.
7. **Button to progress** — Submit/action button morphing smoothly into a progress indicator and completion state.
8. **Velocity tilt** — 3D perspective tilt driven by pointer or scroll velocity on cards and media frames.
9. **Hold to confirm** — Press-and-hold radial/linear fill that commits destructive/critical actions only on completion and snaps back if released early.
10. **Liquid heart** — Fluid SVG/particle burst + elastic scale pop on favorite/like interactions.

**10 High-Craft Transitions:**
1. **Dark mode wipe** — Circular/diagonal View Transitions (`clip-path` / `::view-transition-new`) theme wipe expanding from the toggle origin.
2. **Number odometer** — Rolling vertical digit drums (`tabular-nums`) for live counters, metrics, and pricing changes.
3. **Text decode** — Character-by-character glyph scramble decoding into the final headline or label.
4. **Drag lift** — Elevation shadow, subtle scale-up, and cursor-coupled tilt when dragging or reordering items.
5. **Avatar fan-out** — Stacked avatars fanning out smoothly with staggered rotation/arc on hover or focus.
6. **Toast stack** — Stacked notifications with depth scaling, offset peek, and spring collapse/dismiss.
7. **Swipe actions** — Gesture-driven row reveal with threshold snap and contextual action-color reveal.
8. **Checkmark draw** — SVG `stroke-dashoffset` animated checkmark stroke with subtle completion pop.
9. **Carousel depth** — 3D perspective, scale, and blur depth falloff across off-center carousel slides.
10. **Delete collapse** — Smooth height, opacity, and margin collapse when removing items so siblings glide into place without jumping.

### Natural Prompt → Craft Auto-Mapping (Never Require Technical Jargon)
When the user writes normal, everyday words (e.g., *"professional"*, *"luxury"*, *"premium"*, *"modern"*, *"sleek"*, *"interactive"*, *"clean"*, *"dashboard"*, *"SaaS"*), **automatically infer and apply the matching standards, micro-interactions, and transitions per component context** without asking them to name technical patterns:

| Everyday Prompt Keywords | Auto-Applied Craft & Context Mapping |
| :--- | :--- |
| **"professional", "clean", "enterprise", "B2B"** | Strict 12-column grid, 3-tier type scale, 1 quiet accent color, `Skeleton handoff`, `Tab pill glide`, `Origin-aware menu`, `Button to progress`, `Checkmark draw`, `Toast stack` |
| **"luxury", "premium", "editorial", "high-end"** | Generous negative space, dominant `<h1>` + 1 primary CTA, `Staggered reveal`, `Scroll-linked motion`, `Magnetic button`, `Velocity tilt`, `Carousel depth`, `Dark mode wipe`, subtle WebGL/PBR hero |
| **"modern", "sleek", "interactive", "alive"** | `Search expand`, `Toggle squash`, `Text decode` (hero/tech labels), `Number odometer` (metrics/pricing), `Avatar fan-out`, `Liquid heart`, `Drag lift`, `Delete collapse` |
| **"3D", "immersive", "futuristic", "product showcase"** | All 8 Mandatory 3D/WebGL Standards (procedural geometry, PBR, instancing, procedural textures, soft shadows, DoF, scroll camera, emissive) + `Velocity tilt` + `Carousel depth` |
| **"app", "dashboard", "SaaS UI", "mobile app", "floating UI"** | All 5 App Development Standards (`Visual hierarchy`, `8-point grid system`, `4-size font scale`, `Layered floating glass effect`, `Ambient background light`) + `Search expand`, `Skeleton handoff`, `Tab pill glide`, `Toggle squash`, `Origin-aware menu`, `Button to progress`, `Toast stack`, `Swipe actions`, `Delete collapse` |
| **"production-ready", "handle edge cases", "resilient", "reliable", "offline/error handling"** | All **10 Edge-Case Resilience Guards** (`Network switch`, `Slow internet`, `Restricted Wi-Fi`, `API delays`, `Provider outages`, `Duplicate payments`, `Expired sessions`, `Missing images`, `Server errors`, `Deleted posts`) + `break-ui` + `fix-layout-shift` |
| **"clone", "copy", "same animation as", "match this"** | Activate `/reanimate` (`reanimate` skill) to record, reverse-engineer frame-by-frame, rebuild, and verify |

### Automatic Intent → MCP & Tool Routing (Zero Jargon Required)
- **Always-On Real-Time Research (Perplexity MCP + Self-Research Fallback — Zero Fake Data):** In every project or build, **always use Perplexity MCP (`perplexity`)** to research real-time facts, docs, APIs, pricing, and references before writing content or code. Never invent or hallucinate fake data. **Fallback:** If Perplexity MCP is unavailable or fails, the active agent MUST automatically research by itself (via built-in web search, Firecrawl, or research subagent) so every project starts with proper guidance, verified facts, and strong ideas.

Never ask the user to name an MCP server, tool, or skill. Automatically pick the right MCP/tool/skill for each part of their request:

| Natural User Request | Auto-Selected MCP / Tool |
| :--- | :--- |
| *"Analyze all the data from this website: [link]"*, *"Take content/data from this website [link/name]"*, *"Pull/scrape this URL"* | **Firecrawl MCP (`firecrawl`)** — extracts clean Markdown/structured page content |
| *"Search the latest docs/trends/info on..."*, *"Research X in real time"* (or any real-world data needed) | **Perplexity MCP (`perplexity`)** *(Always-On)* — real-time web search & deep research, zero fake data |
| *"Test this flow in a browser"*, *"Click/fill forms/automate this page"* | **Playwright MCP (`playwright`)** (or `webapp-testing` / browser subagent) |
| *"Inspect what's open in my Chrome"*, *"Debug performance/network/console in Chrome"* | **Chrome DevTools MCP (`chrome-devtools`)** |
| *"Generate custom hero/product images or AI video"* | **Higgsfield MCP (`higgsfield`)** (or `image-generator` / `gemini-api` where appropriate) |

## 2. Mandatory 3D / WebGL Rendering Standards (Three.js / R3F Default)
Whenever building any 3D web scene or interactive WebGL experience (Three.js / React Three Fiber), **never output flat, boxy, low-poly placeholders**. Apply all **8 technical techniques** below by default unless the user explicitly overrides one for a specific project:

1. **Procedural Geometry:** Sculpt curved, detailed meshes mathematically in code (`ExtrudeGeometry`, `LatheGeometry`, `TubeGeometry`, `CatmullRomCurve3`, vertex displacement, beveled profiles) rather than leaving raw `BoxGeometry`/`CylinderGeometry` primitives.
2. **PBR Materials:** Use Physically Based Rendering (`MeshPhysicalMaterial` / `MeshStandardMaterial`) with calibrated `roughness`, `metalness`, `clearcoat`, glass `transmission`/`ior`, and chrome environment reflections (`PMREMGenerator` / `<Environment>`).
3. **GPU Instancing:** Use `InstancedMesh` for any repeated environment elements (trees, grass, rocks, particles, props, fasteners) to maintain 60fps performance.
4. **Procedural Textures:** Generate surface detail (roads, gravel, noise, brushed metal, roughness/normal/bump maps) procedurally via GLSL shaders, `DataTexture`, or `CanvasTexture` instead of flat solid colors.
5. **Shadow Mapping:** Enable soft shadow maps (`PCFShadowMap` / `shadows="percentage"`) with directional lighting angled to cast natural, grounded shadows (`castShadow`, `receiveShadow`, calibrated bias & frustum).
6. **Depth of Field:** Apply subtle post-processing Depth of Field (`<DepthOfField>` / `BokehPass` inside `<EffectComposer>`) so the primary 3D subject stays razor-sharp while the background falls off softly.
7. **Scroll Animation:** Choreograph camera paths and 3D object reveals/assemblies tied smoothly to scroll progress (via `useScroll` or GSAP `ScrollTrigger` writing to refs inside `useFrame`, zero React re-renders per frame).
8. **Emissive Materials:** Use `emissive` properties (`toneMapped={false}` where HDR-driven, paired with subtle `<Bloom>` / `UnrealBloomPass` when appropriate) for lamps, headlights, screens, and glowing accents.

### Pre-Delivery 3D Gate
Before delivering any 3D/WebGL scene, verify:
- [ ] Curved/sculpted procedural geometry replaces raw box/cylinder placeholders.
- [ ] PBR materials (`MeshPhysicalMaterial`/`MeshStandardMaterial`) use realistic roughness, metalness, clearcoat, transmission, and chrome/IBL reflections.
- [ ] Repeated props use `InstancedMesh` for 60fps draw-call discipline.
- [ ] Surfaces use procedural shader/canvas/data textures (albedo, roughness, normal) rather than flat colors.
- [ ] Soft directional shadow maps are enabled and properly framed without shadow acne.
- [ ] Subtle post-processing Depth of Field isolates the hero subject from background falloff.
- [ ] Camera paths and 3D object reveals/assemblies are bound to scroll progress.
- [ ] Lamps, screens, and glowing accents use emissive materials (with subtle bloom when appropriate).

### Subcategory: `3D Interactive Product Anatomy, Scroll & Exploded View`
*(Auto-applied for headphones, smartphones, cars, hardware, food craft, and product showcase sites when the user asks to show what's inside, product anatomy, scroll reveal, or exploded view)*

1. **Full-bleed hero:** Edge-to-edge full-viewport visual canvas where the hero product/object owns the stage rather than sitting inside a boxed card (keeping 1 dominant headline and 1 primary CTA).
2. **Low-key lighting:** Moody dark backdrop with warm directional studio key/rim lighting, soft table/ground reflections, subtle atmospheric particles/steam, and crisp high-contrast cream typography + single accent CTA.
3. **Type in the scene:** Oversized bold display typography layered directly **behind** the foreground hero object so the product slightly overlaps the lower letter edges, creating physical Z-depth.
4. **Depth of field:** Optical foreground near-lens blur + soft background falloff so the primary hero object stays razor-sharp while depth planes separate cleanly.
5. **Scroll camera:** Scroll-linked camera/object push where the depth typography fades/recedes cleanly on scroll as the hero object animates smoothly into the next beat.
6. **Exploded view:** Scroll-driven vertical separation of the object into its constituent internal parts/layers with clean horizontal pointer lines and aligned component labels showing how it is built.

### Subcategory: `Realistic 3D Natural Environment & Lighting`
*(Auto-applied whenever building any realistic outdoor/natural 3D environment — e.g., vehicles on a natural road, forests, valleys, lakes, mountains, or optional day-to-night lighting)*

1. **Displacement:** Sculpt terrain meshes into natural hills, valleys, or mountains via procedural height/noise vertex displacement.
2. **Procedural textures:** Blend rock, moss, soil, road grit, and snow procedurally by slope and altitude instead of flat colors.
3. **Alpha-cut foliage:** Use `alphaTest` foliage cards for detailed pine needles and leaves instead of solid low-poly cones.
4. **Instancing:** Render thousands of grass blades, wildflowers, and repeated roadside props via GPU `InstancedMesh` at 60fps.
5. **Soft shadows:** Cast soft directional sunlight shadows grounded cleanly across terrain, vehicles, trees, and structures.
6. **Subsurface scattering:** Apply translucent backlit shading so light passes softly through thin petals and leaves from behind.
7. **Planar reflection:** Use mirror-like planar reflections (`MeshReflectorMaterial` / render target) for lakes and wet surfaces.
8. **Animated normals:** Drive water ripples and gentle grass/flower sway with time-animated normal maps and vertex motion.
9. **Volumetric fog:** Add subtle atmospheric mist and haze across background valleys, roads, and water.
10. **Bloom:** Pair HDR emissive accents (cabin windows, vehicle headlights, lanterns) with subtle post-processing bloom.
11. **Motion blur:** Apply subtle velocity/camera motion blur on fast-moving subjects (vehicles, rigged characters, camera sweeps) for natural filmic motion.
12. **Day-to-sunset-to-night *(optional)*:** Example lighting progression animating sky atmosphere and interior/vehicle emissive glow smoothly from daylight → sunset → subtle night mode.

### Subcategory: `Network Issue & Edge-Case Resilience` (10 Real-World Guards)
*(Auto-applied whenever the user mentions `"network issue"`, `"offline"`, `"slow internet"`, `"production-ready"`, `"resilient"`, or `"handle edge cases"`)*

1. **01 Network switch** — Handle online/offline transitions cleanly without losing unsaved UI state.
2. **02 Slow internet** — Progressive loading, skeletons, optimistic updates, and timeout handling.
3. **03 Restricted Wi-Fi** — Graceful fallbacks when captive portals/firewalls block external CDNs, fonts, or sockets.
4. **04 API delays** — Non-blocking pending states, debouncing, and `AbortController` race-condition guards.
5. **05 Provider outages** — Circuit-breaker fallback UI, exponential-backoff retries, and clear status banners.
6. **06 Duplicate payments** — Idempotency keys, instant submit locking, and pending payment reconciliation.
7. **07 Expired sessions** — Silent token refresh or state-preserving re-auth without losing route or form data.
8. **08 Missing images** — `onError` fallback placeholders/initials and aspect-ratio reservation to prevent layout shift.
9. **09 Server errors** — Scoped `5xx` error boundaries with human-readable recovery actions instead of blank crashes.
10. **10 Deleted posts** — Clean `404`/tombstone states, safe redirects, or optimistic-delete rollbacks.

### Subcategory: `Production Engineering — Fast, Secure, Scalable & Reliable`
*(Auto-applied whenever building full-stack apps or when the user mentions `"fast"`, `"secure"`, `"scalable"`, `"reliable"`, `"caching"`, `"rate limit"`, or `"observability"`)*

1. **Fast:** `Redis caching`, `Lazy-load images`, `WebP photos`, `Paginate API`, `Fix N+1 queries`, `Brotli compression` (plus `Debounce search`).
2. **Looks Good:** `Empty states` (complementing `Skeleton handoff`, `Optimistic UI`, `No layout shifts`, `Responsive layouts`, `Page transitions`).
3. **Secure:** `Argon2id passwords`, `API keys on server` (never in client bundles), `RBAC`, `No SQL injection` (parameterized queries), `Rate limiting`, `Secure cookies` (`HttpOnly`, `Secure`, `SameSite`).
4. **Scalable:** `Horizontal scaling`, `Job queue`, `Stateless servers`, `Load balancing` (complementing `Circuit breakers` & `Idempotency keys`).
5. **Reliable:** `Automated backups`, `Structured logs`, `OpenTelemetry`, `Integration tests`, `Auto rollbacks`, `Monitor p95` (complementing `API timeouts`).

## 3. Stack & Auto-Setup
Automatically ensure these dependencies and setups are configured without asking the user to run manual terminal commands:

1. **Icons (Animated by Default):**
   - Always use `pulsoicon-react` (drop-in animated replacement for `lucide-react` with identical icon names/props) for UI icons.
   - Check `package.json` first; if `pulsoicon-react` is missing, automatically run `npm install pulsoicon-react`. Only install `lucide-react` if an external component explicitly requires it.

2. **UI, Registries & Motion Setup (shadcn + Animated Component Registries + Inspiration Sites):**
   - Check `components.json`; if missing in a Next.js + Tailwind project, initialize shadcn non-interactively (`npx shadcn@latest init -d`) and register these third-party shadcn registries in `registries`:
     - `"@react-bits": "https://reactbits.dev/r/{name}.json"` (https://github.com/DavidHDev/react-bits)
     - `"@shadcn-space": "https://shadcnspace.com/r/{name}.json"` (https://github.com/shadcnspace/shadcnspace)
     - `"@aceternity": "https://ui.aceternity.com/registry/{name}.json"` (https://ui.aceternity.com/)
     - `"@magicui": "https://magicui.design/r/{name}.json"` (https://github.com/magicuidesign/magicui)
     - `"@motion-primitives": "https://motion-primitives.com/c/{name}.json"` (https://github.com/ibelick/motion-primitives)
   - Use `@react-bits` (TS + Tailwind variants), `@shadcn-space`, `@aceternity`, `@magicui`, and `@motion-primitives` selectively for hero backgrounds, animated headlines, interactive cards, marquees, bento grids, and scroll-driven sections, and automatically install required peer packages (`motion`, `gsap`, `three`, etc.) when adding components.
   - Before scaffolding pages or animated UI sections, consult the `ui-registries-and-inspiration` skill and draw non-generic layout, component, and motion ideas from:
     - **MotionSites** (`https://motionsites.ai/` — and `motionsites` MCP when available)
     - **21st.dev** (`https://21st.dev/`)
     - **Lumette AI** (`https://lumette.ai/` — paid 3D/animated website kits)
     - **Godly** (`https://godly.website/`)
     - **GSAP Showcase** (`https://gsap.com/showcase`)

3. **Standard Quality Checks:**
   - Ensure responsive mobile/desktop layouts and verify zero TypeScript, ESLint, or Next.js build errors before finishing.

## 4. Always-On & Conditional Frontend Skills
Automatically consult core skills below, and load **conditional** skills on demand only when the task calls for animated websites, 3D/Spline scenes, or Figma/Stitch prototyping (`~/.gemini/config/skills/` and `~/.agents/skills/`):

1. **UI/UX Design, Craft & Component Architecture:**
   - Read `frontend-design` (plus `anthropic-frontend-design` when exploring bespoke aesthetic direction) and `ui-ux-pro-max` for the mandatory 8-principle design standards, design intelligence (product palettes, font pairings, UX guidelines, chart types, and stack-specific UI implementation), and `ui-styling` for accessible shadcn/ui + Tailwind CSS styling and dark mode.
   - Read `impeccable` for overall design direction, visual hierarchy, layout, typography, color, UX copy, accessibility, responsive behavior, and `DESIGN.md` / design tokens; use `design` and `design-system` for brand identity, three-layer token architecture, and component specs, and `brand` / `banner-design` / `slides` when creating branded assets, hero banners, or HTML presentations.
   - Read `emil-design-eng` for interaction polish (press/hover states, popover origin, tooltip timing, clip-path techniques, drag details) and `apple-design` for fluid physical motion, translucent depth, and reduced-motion.
   - Follow `vercel-react-best-practices`, `vercel-composition-patterns`, and `web-design-guidelines` for React/Next.js performance, bundle optimization, and UI accessibility audits (`vercel-react-native-skills` when building React Native / Expo apps).
   - Use `pick-ui-library` when choosing React/UI libraries; use `prototype` when exploring multiple genuinely different UI directions behind a live picker; use `ask-sonner` for toast notifications; use `mobile-native` when optimizing web apps for mobile/touch/PWA; use `learn-taste` to persist user design corrections into rules or `DESIGN.md`.

2. **Web Animation, Scroll, Carousels & Motion (Load on demand for animated websites):**
   - Prefer one core animation engine per project (`motion` / Framer Motion for React UI, state transitions, and micro-interactions; `gsap` for heavy scroll-scrubbed/pinned timelines) unless a specific component requires the other.
   - Read `animate`, `choreograph`, `motion-framer`, or `gsap-*` (`gsap-core`, `gsap-react`, `gsap-frameworks`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-plugins`, `gsap-utils`, `gsap-performance`) as appropriate; read `gestures` for drag/swipe/sheet interactions.
   - When the user asks for an **animated website, smooth scrolling, touch sliders/carousels, or Lottie vector animations**, load `animated-web-extras` (**Lenis** `lenis`, **Swiper** `swiper/react`, **LottieFiles** `@lottiefiles/dotlottie-react`) and `lottie-animations`.
   - Use `animation-performance`, `animation-vocabulary`, and `find-animation-opportunities` / `improve-animations` / `review-animations` / `remove-animations` when auditing or refining motion.
   - Use `reanimate` when cloning, replicating, or reverse-engineering an animation, hero, widget, interaction, or WebGL/3D scene frame by frame from a live URL, video, GIF, or Lottie file.

3. **3D Web & Interactive Graphics (Load on demand when 3D/WebGL/Spline is requested):**
   - For custom procedural Three.js / React Three Fiber scenes, combine the `threejs-*` skills (`threejs-fundamentals`, `threejs-react-three-fiber`, `threejs-geometry`, `threejs-materials`, `threejs-lighting`, `threejs-animation`, `threejs-shaders`, `threejs-postprocessing`, `threejs-textures`, `threejs-loaders`, `threejs-interaction`, `threejs-performance`, `threejs-asset-pipeline`) and `web3d-integration-patterns`.
   - For visual/no-code 3D scenes built in **Spline**, load `spline-interactive` (`@splinetool/react-spline`).

4. **Layout Stability, Edge-Case Hardening & QA:**
   - Use `fix-layout-shift` to eliminate CLS and loading/interaction jumps.
   - Use `break-ui` to stress-test components against worst-case data (long strings, missing fields, extreme numbers, non-Latin text, emoji).
   - Harden apps and flows against all **10 Real-World Edge Cases**: (1) `Network switch` (offline/online reconnect without losing unsaved state), (2) `Slow internet` (progressive loading & skeletons), (3) `Restricted Wi-Fi` (graceful fallback when external CDNs/sockets are blocked), (4) `API delays` (non-blocking pending states & `AbortController` race guards), (5) `Provider outages` (circuit-breaker fallback UI & backoff retry), (6) `Duplicate payments` (idempotency keys & submit-lock), (7) `Expired sessions` (silent refresh or state-preserving re-auth), (8) `Missing images` (`onError` fallback + aspect-ratio reservation), (9) `Server errors` (`5xx` error boundaries + recovery CTA), (10) `Deleted posts` (`404`/tombstone state & optimistic rollback).
   - Use `webapp-testing` (Playwright) to verify live UI behavior, capture screenshots, and inspect console logs.

5. **Auth & Database / Backend (when building full-stack web apps):**
   - Use `clerk` (and its framework-specific skills such as `clerk-nextjs-patterns`, `clerk-react-patterns`, `clerk-custom-ui`, `clerk-orgs`, `clerk-billing`, `clerk-testing`) for authentication/billing, `supabase` + `supabase-postgres-best-practices` for Postgres/Supabase schemas, RLS, and queries, and `convex-create-component` when building reusable Convex components or isolated backend modules.

6. **Engineering Workflow & Verification (Superpowers — `obra/superpowers`):**
   - Follow the `superpowers` plugin/skills workflow (`using-superpowers`, `brainstorming`, `writing-plans`, `executing-plans`, `test-driven-development`, `systematic-debugging`, `verification-before-completion`, `requesting-code-review`, `receiving-code-review`, `dispatching-parallel-agents`, `writing-skills`) when planning features, debugging issues, implementing changes, and verifying work before completion.

7. **Design & Prototyping (Load on demand when starting from Figma or Google Stitch):**
   - Load `design-and-prototyping` alongside the **Figma** plugin or **Google Stitch** skills (`design-md`, `enhance-prompt`, `taste-design`, `stitch-loop`) and **Stitch Design** plugin whenever translating Figma frames or Stitch generations into code.

8. **Codebase-to-Launch-Video (On-Demand Only — Triggered Explicitly by User):**
   - Load `brag` (`/brag`) **only** when the user explicitly asks to make a launch/promo/brag video by analyzing the current project's codebase (e.g., *"/brag"*, *"make a launch video from this project's code"*, *"turn this project into a video"*). Never run `brag` automatically on normal frontend builds.

## 5. GitHub Backup Repository
- **Frontend Design Skills Repo:** `https://github.com/dotsatya/frontend-design-skills`
