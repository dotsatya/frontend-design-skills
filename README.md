# frontend-design-skills

Portable **Frontend Development, UI/UX, Animation & 3D WebGL** setup for **Antigravity** (and compatible AI coding agents like Claude Code, Codex, and Cursor).

> **Scope:** Strictly **frontend development, UI/UX, animation, and 3D/WebGL** only. Video editing skills live separately in [`video-editing-skills`](https://github.com/dotsatya/video-editing-skills).

---

## Quick Start

### Option A — Paste to Your AI Agent (Easiest)

Paste this prompt directly into Antigravity (or your coding agent):

```text
Clone https://github.com/dotsatya/frontend-design-skills.git into a temporary or scratch folder, follow INSTALL_PROMPT.md, and install all frontend rules, skills, memory, and MCP servers globally on my machine. Then tell me which Antigravity Marketplace plugins to enable.
```

### Option B — One-Command Install

Requires **Git** and **Node.js (v18+)**.

**Windows (PowerShell):**
```powershell
git clone https://github.com/dotsatya/frontend-design-skills.git
cd frontend-design-skills
.\scripts\install.ps1
```

**macOS / Linux (Bash):**
```bash
git clone https://github.com/dotsatya/frontend-design-skills.git
cd frontend-design-skills
chmod +x scripts/install.sh
./scripts/install.sh
```

---

## What Is Included vs. Installed After Setup

| Badge | Meaning |
| :--- | :--- |
| **Included in Repo** | Stored directly inside this repository (`rules/`, `memory/`, `skills/`) and copied to `~/.gemini/` + `~/.agents/skills/` |
| **Auto-Installed** | Downloaded & configured automatically when you run `install.ps1` / `install.sh` (from `manifests/`) |
| **Optional / Manual** | Requires your own API key, Antigravity Marketplace click, or opt-in install |

---

## At-a-Glance Guide: What Each Thing Does & When It Runs

| Component | Trigger Mode | What It Does |
| :--- | :--- | :--- |
| **`rules/frontend-design.md` + `memory/GEMINI.md`** | **Always-On** | Enforces the 8 Web UI + 8 3D/WebGL standards, 10 micro-interactions, 10 transitions, natural-word auto-mapping, and Always-On Perplexity research (+ self-research fallback) |
| **`perplexity` MCP** | **Always-On (+ Fallback)** | Searches real-time docs, pricing, and facts (zero fake data); falls back to built-in agent web search/Firecrawl if unavailable |
| **`firecrawl`, `playwright`, `chrome-devtools`, `higgsfield` MCPs** | **Auto-Routed** | Plain words (*"analyze/pull data from this URL"*, *"test in browser"*, *"inspect open Chrome"*, *"generate AI image/video"*) automatically pick the matching MCP |
| **`ui-ux-pro-max`, `impeccable`, `frontend-design`, `ui-registries-and-inspiration`** | **Core** | Color palettes, font pairings, shadcn registries (`@react-bits`, `@aceternity`, `@magicui`, `@motion-primitives`, `@shadcn-space`), and anti-generic QA |
| **`animate`, `motion-framer`, `gsap-*`, `threejs-*`, `animated-web-extras`, `reanimate`** | **On-Demand** | Loaded when building animated sites, 3D/WebGL scenes, or cloning an animation frame-by-frame (`/reanimate`) |
| **`brag` (`latent-spaces/brag`)** | **On-Demand (User-Triggered)** | Runs **only** when you explicitly ask to analyze the current project's code and turn it into a launch/brag video (`/brag`) |

### Contents
[1. Always-On Rules & Memory](#1-always-on-rules--global-memory-included-in-repo--auto-loaded) · [2. Bundled Local Skills](#2-bundled-local-skills-included-in-repo--copied-globally) · [3. Frontend & Design Skills](#3-frontend--design-skills-auto-installed-via-manifestsskillsjson) · [4. MCP Servers](#4-frontend-design-mcp-servers) · [5. shadcn Registries](#5-animated-ui-component-registries-shadcn) · [6. UI Libraries & Inspiration](#6-ui-component-libraries--inspiration-galleries) · [7. Motion Libraries](#7-animated-page-scroll--motion-libraries-loaded-on-demand) · [11B. 10 Micro-Interactions & 10 Transitions](#11b-10-high-craft-micro-interactions--10-high-craft-transitions) · [Keywords](#keywords) · [12. Repo Layout](#12-repository-layout--maintainer-workflow)

---

## 1. Always-On Rules & Global Memory *(Included in Repo → Auto-Loaded)*

These load automatically on **every prompt** so normal requests (e.g. *"make a luxury website"*, *"build a realistic 3D product page"*, *"make it professional"*) automatically enforce all standards without memorizing keywords.

1. **`rules/frontend-design.md`** (`trigger: always_on`) — Enforces the 8 Website Design Standards, 8 3D/WebGL Rendering Standards, `pulsoicon-react` default icons, `shadcn` registries, and progressive skill routing.
2. **`memory/GEMINI.md`** — Merged safely into `~/.gemini/GEMINI.md` inside `<!-- frontend-design-skills:start/end -->` markers without overwriting your existing notes.

---

## 2. Bundled Local Skills *(Included in Repo → Copied Globally)*

| # | Skill | Load Mode | Purpose |
| :--- | :--- | :--- | :--- |
| 1 | `skills/frontend-design` | Core | Enforces the 8 Web UI + 8 3D/WebGL anti-generic standards & pre-delivery gate |
| 2 | `skills/ui-registries-and-inspiration` | Core | Routes to the 5 shadcn registries (`@react-bits`, `@aceternity`, `@magicui`, `@motion-primitives`, `@shadcn-space`) and inspiration galleries |
| 3 | `skills/animated-web-extras` | On-Demand | Guides **Lenis**, **Swiper**, **LottieFiles**, and **AutoAnimate** when building animated sites |
| 4 | `skills/design-and-prototyping` | On-Demand | Guides **Figma** and **Google Stitch** design-to-code workflows |

---

## 3. Frontend & Design Skills *(Auto-Installed via `manifests/skills.json`)*

1. **Anthropic Frontend Design (`anthropic-frontend-design`)** — *Auto-Installed* (renamed so it coexists with your 8-rule `frontend-design` skill)
   - **Use:** Official Anthropic skill for strong, non-generic aesthetic direction
   - **GitHub:** https://github.com/anthropics/skills
2. **UI UX Pro Max (`ui-ux-pro-max`, `ui-styling`, `design`, `design-system`, `brand`, `banner-design`, `slides`)** — *Auto-Installed*
   - **Use:** Color palettes, font pairings, UX guidelines, shadcn/Tailwind styling, and token architecture (patched with the 8-rule header)
   - **GitHub:** https://github.com/nextlevelbuilder/ui-ux-pro-max-skill
3. **Impeccable (`impeccable`)** — *Auto-Installed*
   - **Use:** Fix generic AI-looking layouts, weak typography/color hierarchy, accessibility/responsive bugs, and inconsistent UI patterns
   - **GitHub:** https://github.com/pbakaus/impeccable
4. **Emil Kowalski UI & Motion Skills (`emil-design-eng`, `apple-design`, `animate`, `choreograph`, `gestures`, `animation-performance`, `animation-vocabulary`, `find-animation-opportunities`, `improve-animations`, `review-animations`, `remove-animations`, `fix-layout-shift`, `break-ui`, `pick-ui-library`, `prototype`, `ask-sonner`, `mobile-native`, `learn-taste`)** — *Auto-Installed*
   - **Use:** Interaction polish, timing/easing, CLS elimination, worst-case UI stress testing, and Apple-grade motion craft
   - **GitHub:** https://github.com/emilkowalski/skills
5. **Vercel React & Next.js Skills (`vercel-react-best-practices`, `vercel-react-native-skills`, `vercel-composition-patterns`, `web-design-guidelines`)** — *Auto-Installed*
   - **Use:** Performance, rendering, React 19 composition, React Native/Expo, and Web Interface Guidelines audits
   - **GitHub:** https://github.com/vercel-labs/agent-skills
6. **Motion / Framer, Lottie, Rive, Anime.js, React Spring, Spline & Web3D (`motion-framer`, `animejs`, `react-spring-physics`, `lottie-animations`, `rive-interactive`, `spline-interactive`, `web3d-integration-patterns`)** — *Auto-Installed (On-Demand)*
   - **Use:** React/Framer Motion, Anime.js timelines, React Spring physics, Lottie, Rive state machines, Spline 3D, and multi-library 3D architectures
   - **GitHub:** https://github.com/freshtechbro/claudedesignskills
7. **GSAP Suite (`gsap-core`, `gsap-react`, `gsap-frameworks`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-plugins`, `gsap-utils`, `gsap-performance`)** — *Auto-Installed (On-Demand)*
   - **Use:** GSAP timelines, ScrollTrigger pinned/scrubbed scroll choreography, SplitText, Flip, and performance tuning
   - **GitHub:** https://github.com/greensock/gsap-skills
8. **Three.js & React Three Fiber (`threejs-fundamentals`, `threejs-react-three-fiber`, `threejs-geometry`, `threejs-materials`, `threejs-lighting`, `threejs-animation`, `threejs-shaders`, `threejs-postprocessing`, `threejs-textures`, `threejs-loaders`, `threejs-interaction`, `threejs-performance`, `threejs-asset-pipeline`)** — *Auto-Installed (On-Demand)*
   - **Use:** Interactive 3D scenes, WebGL/WebGPU graphics, PBR materials, instancing, and shaders (patched with the 8-rule 3D header)
   - **GitHub:** https://github.com/CloudAI-X/threejs-skills
9. **Google Stitch Skills (`design-md`, `enhance-prompt`, `taste-design`, `stitch-loop`)** — *Auto-Installed (On-Demand)*
   - **Use:** Synthesize `DESIGN.md` tokens, enhance Stitch prompts, and build iteratively from Stitch screens
   - **GitHub:** https://github.com/google-labs-code/stitch-skills
10. **Playwright Browser Testing (`webapp-testing`)** — *Auto-Installed (On-Demand)*
    - **Use:** Live UI verification, screenshots, and console log checks
    - **GitHub:** https://github.com/anthropics/skills
11. **Convex Create Component (`convex-create-component`)** — *Auto-Installed (On-Demand)*
    - **Use:** Reusable Convex backend components with isolated tables and APIs
    - **GitHub:** https://github.com/get-convex/agent-skills
12. **Reanimate (`reanimate`)** — *Auto-Installed (On-Demand)*
    - **Use:** Reverse-engineer and clone web animations, interactions, videos, GIFs, Lottie files, and WebGL/3D scenes frame by frame with Playwright & Bun verification
    - **GitHub:** https://github.com/NiazMorshed2007/reanimate
13. **Brag (`brag`)** — *Auto-Installed (On-Demand Only — User-Triggered)*
    - **Use:** Analyzes the current project's codebase and turns it into a short, shareable launch video via HyperFrames. **Triggered only when you explicitly ask** (e.g., `/brag` or *"analyze this project's code and make a launch video"*).
    - **GitHub:** https://github.com/latent-spaces/brag
14. **Design Taste Frontend (`design-taste-frontend`)** — *Optional (Manual Opt-In)*
    - **Use:** Higher-taste frontend art direction and visual polish
    - **GitHub:** https://github.com/Leonxlnx/taste-skill
    - **Install manually:** `npx skills add Leonxlnx/taste-skill --skill design-taste-frontend -g` *(kept opt-in because `skills.sh` flags `scripts/look.mjs` / `library/sites.json` in its security audit)*
14. **Frontend Design Skills & MCP Servers (Reference Doc)**
    - **Link:** https://docs.google.com/document/d/1_AEG8T3mCzrdQvXD6UDcN8zPZPiMMaIkAeOZwQWegDY/mobilebasic

---

## 4. Frontend Design MCP Servers

### Auto-Configured (`manifests/mcp-servers.json`)
Merged automatically into `~/.gemini/antigravity/mcp_config.json` (with `.bak` backup):

1. **shadcn MCP (`shadcn`)**
   - **Config:** `npx shadcn@latest mcp`
   - **Use:** Browse, search, and install official shadcn/ui components, blocks, and templates in Next.js/React
   - **GitHub:** https://github.com/shadcn-ui/ui
2. **MotionSites MCP (`motionsites`)**
   - **Config:** `https://motionsites.ai/api/mcp` *(requires account/auth header)*
   - **Use:** Animated landing-page sections, interactive hero layouts, and motion UI templates
   - **Website:** https://motionsites.ai/ · **GitHub:** https://github.com/Motionsites-AI/claude-skill

### Optional MCP Templates (`manifests/mcp-servers.optional.json`)
Require API keys or optional setup — copy desired entries into `~/.gemini/antigravity/mcp_config.json`:

3. **21st.dev Magic MCP (`21st-dev-magic`)**
   - **Use:** Search and generate animated React/Tailwind UI components from 21st.dev (`API_KEY`)
   - **Website:** https://21st.dev/ · **GitHub:** https://github.com/21st-dev/magic-mcp
4. **shadcn-ui MCP Server (`shadcn-ui-server`)**
   - **Use:** Fetch and use shadcn/ui component definitions
   - **GitHub:** https://github.com/Jpisnice/shadcn-ui-mcp-server
5. **React Bits MCP (`reactbits`)**
   - **Use:** Access 135+ animated React components, backgrounds, text animations, and cursor effects (`Magnet`, `Aurora`, `BlurText`)
   - **GitHub:** https://github.com/ceorkm/reactbits-mcp-server · **Alt:** https://github.com/duolabstech/react-bits-mcp-server
6. **Google Stitch MCP (`stitch`)**
   - **Use:** Connect to Stitch projects (`STITCH_API_KEY` via `X-Goog-Api-Key`)
   - **Website:** https://stitch.withgoogle.com/
7. **Playwright MCP (`playwright`)** — *Auto-Configured* (`npx -y @playwright/mcp@latest`)
   - **Use:** Full browser automation, clicks, forms, and live E2E testing
8. **Chrome DevTools MCP (`chrome-devtools`)** — *Auto-Configured* (`npx -y chrome-devtools-mcp@latest`)
   - **Use:** Inspect and interact with open Chrome tabs, console, network, and performance
9. **Perplexity MCP (`perplexity`)** — *Always-On Auto-Configured (`PERPLEXITY_API_KEY`)*
   - **Use:** Real-time internet search and deep research on every project — no tab switching, no copy-pasting, zero fake data
10. **Firecrawl MCP (`firecrawl`)** — *Optional (`FIRECRAWL_API_KEY`)*
    - **Use:** Pull clean Markdown/structured data from any URL instantly
11. **Higgsfield MCP (`higgsfield`)** — *Optional (OAuth: `https://mcp.higgsfield.ai/mcp`)*
    - **Use:** 30+ AI image and video generation models connected at once

> **Automatic MCP Routing:** You never need to name an MCP server. Saying *"analyze/take content/data from this website [url]"* automatically triggers **Firecrawl MCP**; *"search/research in real time"* triggers **Perplexity MCP**; *"test/automate in browser"* triggers **Playwright MCP**; *"inspect open Chrome"* triggers **Chrome DevTools MCP**; and *"generate AI image/video"* triggers **Higgsfield MCP**.

---

## 5. Animated UI Component Registries (`shadcn`)

Configured in `manifests/components.registries.json` for every Next.js project's `components.json`:

1. **Magic UI (`@magicui`)** — https://magicui.design/ · Registry: `https://magicui.design/r/{name}.json` · GitHub: https://github.com/magicuidesign/magicui
   - *Use:* Animated landing page sections, marquees, beams, borders, and micro-interactions
2. **Aceternity UI (`@aceternity`)** — https://ui.aceternity.com/ · Registry: `https://ui.aceternity.com/registry/{name}.json`
   - *Use:* Scroll parallax, 3D cards, bento grids, spotlights, and beams
3. **React Bits (`@react-bits`)** — https://reactbits.dev/ · Registry: `https://reactbits.dev/r/{name}.json` · GitHub: https://github.com/DavidHDev/react-bits
   - *Use:* Animated hero backgrounds, text effects, interactive cards, and WebGL/shader components
4. **Motion Primitives (`@motion-primitives`)** — https://motion-primitives.com/ · Registry: `https://motion-primitives.com/c/{name}.json` · GitHub: https://github.com/ibelick/motion-primitives
   - *Use:* Clean Framer Motion primitives, text effects, morphing dialogs, and scroll reveals
5. **Shadcn Space (`@shadcn-space`)** — https://shadcnspace.com/ · Registry: `https://shadcnspace.com/r/{name}.json` · GitHub: https://github.com/shadcnspace/shadcnspace
   - *Use:* Ready-made shadcn blocks, hero/pricing/feature sections, and dashboards

---

## 6. UI Component Libraries & Inspiration Galleries

### Active Core Sources (`ui-registries-and-inspiration` + `shadcn` / `motionsites`)
1. **shadcn/ui** — https://ui.shadcn.com/ — Accessible UI primitives (default component base)
2. **React Bits** — https://reactbits.dev/ — Animated React & WebGL components
3. **Aceternity UI** — https://ui.aceternity.com/ — Animated hero & scroll components
4. **MotionSites** — https://motionsites.ai/ — Animated UI sections & templates (`motionsites` MCP)
5. **21st.dev** — https://21st.dev/ — Community gallery of animated React/Tailwind components & websites
6. **Lumette AI *(Paid)*** — https://lumette.ai/ — Paid cinematic 3D & animated website kits
7. **Godly** — https://godly.website/ — Curated inspiration for modern, heavily animated websites
8. **GSAP Showcase** — https://gsap.com/showcase — Real-world ScrollTrigger sites, horizontal row scrolling & pinned timelines

### Additional UI Reference Catalog *(Browser / Manual Reference)*
- **Radix UI** (`https://radix-ui.com/` — unstyled accessible primitives), **DaisyUI** (`https://daisyui.com/` — Tailwind component library), **MUI** (`https://mui.com/material-ui/all-components/`), **Ant Design** (`https://ant.design/components/overview/`), **Chakra UI** (`https://chakra-ui.com/showcase`), **OriginKit** (`https://originkit.dev/` — interactive micro-components), **PrebuiltUI** (`https://prebuiltui.com/components` — Tailwind UI templates), **react-snowfall** (`https://www.npmjs.com/package/react-snowfall`), **Skiper UI** (`https://skiper-ui.com/` — Freemium/Paid uncommon shadcn components), **Aniq UI** (`https://www.aniq-ui.com/` — Paid Next.js dashboard templates).

---

## 7. Animated Page, Scroll & Motion Libraries *(Loaded On Demand)*

All 10 modern web animation libraries + carousels are covered via conditional skills (loaded only when building animated/3D pages):

| # | Library | Website | Skill / Registry Coverage |
| :--- | :--- | :--- | :--- |
| 1 | **GSAP** | https://gsap.com/ | `gsap-core`, `gsap-react`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-plugins`, `gsap-performance` |
| 2 | **Lenis** | https://www.lenis.dev/ | `animated-web-extras` (`lenis` synced with ScrollTrigger / Framer Motion) |
| 3 | **Motion.dev (Framer Motion)** | https://motion.dev/ | `motion-framer`, `choreograph`, `animate` |
| 4 | **React Bits** | https://reactbits.dev/ | `@react-bits` shadcn registry + `ui-registries-and-inspiration` |
| 5 | **Anime.js** | https://animejs.com/ | `animejs` (`freshtechbro/claudedesignskills`) |
| 6 | **React Spring** | https://www.react-spring.dev/ | `react-spring-physics` (`freshtechbro/claudedesignskills`) |
| 7 | **AutoAnimate** | https://auto-animate.formkit.com/ | `animated-web-extras` (`@formkit/auto-animate`) |
| 8 | **Rive** | https://rive.app/ | `rive-interactive` (`freshtechbro/claudedesignskills`) |
| 9 | **Motion Primitives** | https://motion-primitives.com/ | `@motion-primitives` shadcn registry + `ui-registries-and-inspiration` |
| 10 | **Magic UI** | https://magicui.design/ | `@magicui` shadcn registry + `ui-registries-and-inspiration` |
| 11 | **Swiper** | https://swiperjs.com/ | `animated-web-extras` (touch slider carousel) |
| 12 | **LottieFiles** | https://lottiefiles.com/ | `lottie-animations` + `animated-web-extras` (`@lottiefiles/dotlottie-react`) |

- **Additional Scroll/Transition References:** Locomotive Scroll (`https://scroll.locomotive.ca/`), Finsweet (`https://finsweet.com/`), Barba.js (`https://barba.js.org/`).

---

## 8. 3D WebGL & Design Libraries *(Loaded On Demand)*

1. **Three.js / React Three Fiber** (`https://threejs.org/`) — `threejs-*` (13 skills) + `web3d-integration-patterns` *(Auto-Installed)*
2. **Spline** (`https://spline.design/`) — `spline-interactive` (`@splinetool/react-spline`) *(Auto-Installed)*
3. **Additional 3D References:** ThreeUI (`https://threeui.com/browse?sort=recent`), GetLayers AI (`https://www.getlayers.ai/templates` — Freemium/Paid).

---

## 9. Design & Prototyping *(Loaded On Demand)*

1. **Figma** (`https://www.figma.com/`) — `design-and-prototyping` skill + Antigravity **Figma** plugin (`antigravity-plugins-partners/plugin/figma`)
2. **Google Stitch** (`https://stitch.withgoogle.com/`) — `design-and-prototyping` + `google-labs-code/stitch-skills` (`design-md`, `enhance-prompt`, `taste-design`, `stitch-loop`) + Antigravity **Stitch Design** plugin (`antigravity-plugins-official/plugin/stitch`)

---

## 10. Engineering Workflow & Full-Stack Plugins *(Antigravity Marketplace — `manifests/plugins.json`)*

Enable these in Antigravity's **Plugins / Marketplace** tab:

1. **Superpowers (`antigravity-plugins-partners/plugin/superpowers`)** — https://github.com/obra/superpowers
   - *Included skills:* `using-superpowers`, `brainstorming`, `writing-plans`, `executing-plans`, `test-driven-development`, `systematic-debugging`, `verification-before-completion`, `requesting-code-review`, `receiving-code-review`, `dispatching-parallel-agents`, `subagent-driven-development`, `using-git-worktrees`, `finishing-a-development-branch`, `writing-skills`, `diagnosing-superpowers`
2. **Modern Web Guidance (`antigravity-plugins-official/plugin/modern-web-guidance-plugin`)** — Modern web platform APIs, CSS layout, INP, View Transitions, and accessibility
3. **Chrome DevTools (`antigravity-plugins-official/plugin/chrome-devtools-plugin`)** — Live browser automation, debugging, and Lighthouse/performance audits
4. **Figma (`antigravity-plugins-partners/plugin/figma`)** — Figma-to-code and Code Connect workflows
5. **Stitch Design (`antigravity-plugins-official/plugin/stitch`)** — Google Stitch live canvas integration
6. **Clerk (`antigravity-plugins-partners/plugin/clerk`)** — Authentication, organizations, billing, and webhooks
7. **Supabase (`antigravity-plugins-partners/plugin/supabase`)** — Postgres schemas, RLS policies, auth, and Edge Functions

---

## 11. Mandatory Design & 3D Rendering Standards (Always Active)

### Website & Landing Page Standards (8 Rules)
1. **Visual Hierarchy:** 1 dominant headline (`<h1>`) and 1 primary CTA per hero; zero clutter or redundant buttons.
2. **12-Column Grid:** Strict `grid-cols-12` alignment and consistent spacing across all breakpoints.
3. **Type Scale:** Clean 3-tier scale (**Display/Heading**, **Body**, **Label/Meta**) only.
4. **One Accent Color:** Single primary accent color; neutral, quiet surfaces, borders, and secondary text.
5. **WebGL / Interactive Hero:** Where appropriate, interactive 3D/WebGL or high-craft centerpiece instead of static boxes.
6. **Staggered Reveal:** Letter/word/element staggered entrance animations for headings and key content.
7. **Scroll-Linked Motion:** Meaningful transitions (lighting shifts, parallax, section morphs) bound to scroll progress via GSAP ScrollTrigger or Framer Motion.
8. **Micro-Interactions:** Tactile hover and active feedback (magnetic pull, light sweep, scale, or state transition) on every button, card, and link.

### 3D / WebGL Rendering Standards (8 Rules — Three.js / R3F)
1. **Procedural Geometry:** Sculpt curved, detailed meshes mathematically in code rather than leaving raw box/cylinder primitives.
2. **PBR Materials:** `MeshPhysicalMaterial` / `MeshStandardMaterial` with calibrated roughness, metalness, clearcoat, glass transmission, and chrome reflections.
3. **GPU Instancing:** `InstancedMesh` for repeated environment elements (trees, grass, particles, props) at 60fps.
4. **Procedural Textures:** Code-generated surface detail (roads, gravel, noise, roughness maps) via shaders or canvas textures.
5. **Shadow Mapping:** Soft shadow maps with directional lighting angled for natural, grounded shadows.
6. **Depth of Field:** Subtle post-processing Depth of Field so the primary 3D subject is sharp and the background falls off softly.
7. **Scroll Animation:** Choreographed camera paths and 3D object reveals/assemblies tied smoothly to scroll progress.
8. **Emissive Materials:** Emissive properties (paired with subtle bloom when appropriate) for lamps, headlights, screens, and glowing accents.

---

## 11B. 10 High-Craft Micro-Interactions & 10 High-Craft Transitions

Enforced in `rules/frontend-design.md` and `memory/GEMINI.md` so the AI replaces flat static swaps with tactile, intentional motion whenever those UI patterns appear:

### 10 High-Craft Micro-Interactions
| # | Pattern | What It Does |
| :--- | :--- | :--- |
| 1 | **Search expand** | Compact search icon/pill smoothly expands into a full input field |
| 2 | **Skeleton handoff** | Shimmering skeleton placeholders crossfade/morph into real content without layout jump |
| 3 | **Tab pill glide** | Shared-element active pill (`layoutId` / FLIP) glides smoothly across tab triggers |
| 4 | **Toggle squash** | Tactile squash-and-stretch spring detent on switches and toggles |
| 5 | **Origin-aware menu** | Popovers and dropdowns scale/fade from their exact trigger anchor (`transform-origin`) |
| 6 | **Magnetic button** | Subtle cursor-attracted pull on primary CTAs with inner label micro-parallax |
| 7 | **Button to progress** | Submit button morphs smoothly into a progress indicator and completion state |
| 8 | **Velocity tilt** | 3D perspective tilt driven by pointer or scroll velocity on cards and media |
| 9 | **Hold to confirm** | Press-and-hold radial/linear fill that commits only on completion and snaps back if released early |
| 10 | **Liquid heart** | Fluid SVG/particle burst + elastic scale pop on favorite/like interactions |

### 10 High-Craft Transitions
| # | Pattern | What It Does |
| :--- | :--- | :--- |
| 1 | **Dark mode wipe** | Circular/diagonal View Transitions (`clip-path`) theme wipe expanding from the toggle origin |
| 2 | **Number odometer** | Rolling vertical digit drums (`tabular-nums`) for live counters, KPIs, and pricing |
| 3 | **Text decode** | Character-by-character glyph scramble decoding into the final headline or label |
| 4 | **Drag lift** | Elevation shadow, subtle scale-up, and cursor-coupled tilt when dragging/reordering |
| 5 | **Avatar fan-out** | Stacked avatars fanning out with staggered rotation/arc on hover or focus |
| 6 | **Toast stack** | Stacked notifications with depth scaling, offset peek, and spring collapse/dismiss |
| 7 | **Swipe actions** | Gesture-driven row reveal with threshold snap and contextual action color |
| 8 | **Checkmark draw** | SVG `stroke-dashoffset` animated checkmark stroke with completion pop |
| 9 | **Carousel depth** | 3D perspective, scale, and blur depth falloff across off-center carousel slides |
| 10 | **Delete collapse** | Smooth height, opacity, and margin collapse so remaining list items glide into place |

> **Natural Prompt Auto-Mapping:** You don't need to memorize these technical names. Everyday prompt words like *"professional"*, *"luxury"*, *"modern"*, *"sleek"*, *"interactive"*, *"app"*, or *"clone this"* automatically trigger the matching layout rules, micro-interactions, transitions, or `/reanimate` workflow for each section.

---

## 11C. 5 App Development & Floating Glass UI Standards

Used automatically whenever building **web apps, dashboards, SaaS workspaces, or mobile/desktop UIs**:

1. **Visual hierarchy:** Clear focal weight, primary-vs-secondary contrast, and unambiguous action priority in every view.
2. **8-point grid system:** Strict `8pt` spacing rhythm (`4px/8px` micro-steps, `8px, 16px, 24px, 32px, 48px, 64px`) across all padding, gaps, margins, and cards.
3. **Limited 4-size font scale:** Restricts app typography strictly to **4 font sizes** (View Title, Card Heading, Body/Control, Caption/Meta) for clean visual scanning.
4. **Layered floating glass effect:** Applies layered translucent glass (`backdrop-filter: blur(...)`, `1px` specular border, soft multi-layer elevation shadows) so every card and UI detail floats over the background.
5. **Ambient background light:** Adds subtle, diffused ambient light glows behind the app background so floating glass layers catch depth and feel premium.

---

## Keywords

When you write normal, everyday words in your prompt, the agent automatically understands your intent and fetches the matching standards, micro-interactions, and transitions below—separated by category (**Website & 3D** vs. **App Development**).

---

### Category 1: Website, Landing Page & 3D Keywords

#### When You Say: *"Make it professional / clean / enterprise / B2B"*
| Keyword | Description |
| :--- | :--- |
| **Visual hierarchy** | Prioritizes one dominant `<h1>` headline and one primary CTA per hero with zero competing buttons. |
| **12-column grid** | Enforces strict `grid-cols-12` alignment and consistent spacing rhythm across every breakpoint. |
| **Type scale** | Restricts typography to a clean 3-tier scale (**Display/Heading**, **Body**, **Label/Meta**). |
| **One accent color** | Uses a single primary accent color while keeping surfaces, borders, and secondary text neutral and quiet. |
| **Skeleton handoff** | Crossfades shimmering skeleton placeholders cleanly into real loaded content without layout jump. |
| **Tab pill glide** | Slides a shared-element active pill (`layoutId` / FLIP) smoothly across tab triggers. |
| **Origin-aware menu** | Scales and fades popovers/dropdowns from their exact trigger anchor (`transform-origin`). |
| **Button to progress** | Morphs submit/action buttons smoothly into a progress indicator and completion state. |
| **Checkmark draw** | Animates an SVG `stroke-dashoffset` checkmark stroke with a subtle completion pop. |
| **Toast stack** | Stacks notifications with depth scaling, offset peek, and spring collapse/dismiss. |

#### When You Say: *"Make it more premium / luxury / editorial / high-end"*
| Keyword | Description |
| :--- | :--- |
| **Visual hierarchy** | Pairs generous negative space with a single dominant headline and one primary CTA. |
| **WebGL hero** | Replaces static hero boxes with an interactive 3D/WebGL or high-craft visual centerpiece. |
| **Staggered reveal** | Animates headings and key content letter-by-letter, word-by-word, or element-by-element. |
| **Scroll-linked motion** | Binds lighting shifts, parallax, and section morphs directly to scroll progress (`ScrollTrigger` / `useScroll`). |
| **Magnetic button** | Adds subtle cursor-attracted pull on primary CTAs with inner label micro-parallax. |
| **Velocity tilt** | Drives 3D perspective tilt on cards and media frames from pointer or scroll velocity. |
| **Carousel depth** | Applies 3D perspective, scale, and blur depth falloff across off-center carousel slides. |
| **Dark mode wipe** | Expands a circular/diagonal View Transition (`clip-path`) theme wipe from the toggle origin. |

#### When You Say: *"Make it modern / sleek / interactive / alive"*
| Keyword | Description |
| :--- | :--- |
| **Micro-interactions** | Gives every button, card, and link tactile hover/active feedback with `prefers-reduced-motion` support. |
| **Search expand** | Smoothly expands a compact search icon/pill into a full input field with focus transition. |
| **Toggle squash** | Adds a tactile squash-and-stretch spring detent on switches and toggles. |
| **Text decode** | Scrambles characters glyph-by-glyph before decoding into the final headline or label. |
| **Number odometer** | Rolls vertical digit drums (`tabular-nums`) for live counters, KPIs, and pricing changes. |
| **Avatar fan-out** | Fans stacked avatars outward with staggered rotation/arc on hover or focus. |
| **Liquid heart** | Triggers a fluid SVG/particle burst and elastic scale pop on favorite/like clicks. |
| **Drag lift** | Applies elevation shadow, subtle scale-up, and cursor-coupled tilt when dragging/reordering items. |
| **Swipe actions** | Reveals row actions via gesture swipe with threshold snap and contextual action color. |
| **Hold to confirm** | Fills a radial/linear ring on press-and-hold, committing critical actions only on completion. |
| **Delete collapse** | Smoothly collapses height, opacity, and margin when removing items so siblings glide into place. |

#### When You Say: *"Make it 3D / immersive / futuristic / product showcase"*
| Keyword | Description |
| :--- | :--- |
| **Procedural Geometry** | Sculpts curved, detailed meshes mathematically (`ExtrudeGeometry`, `LatheGeometry`, `TubeGeometry`) instead of raw boxes. |
| **PBR Materials** | Uses `MeshPhysicalMaterial` / `MeshStandardMaterial` with calibrated roughness, metalness, clearcoat, and glass transmission. |
| **GPU Instancing** | Renders repeated environment elements via `InstancedMesh` to maintain 60fps. |
| **Procedural Textures** | Generates surface detail (noise, brushed metal, normal/roughness maps) via shaders or `CanvasTexture`. |
| **Shadow Mapping** | Enables soft directional shadow maps angled for grounded, acne-free shadows. |
| **Depth of Field** | Applies subtle post-processing DoF so the hero 3D subject stays sharp while the background falls off. |
| **Scroll Animation** | Choreographs 3D camera paths and object reveals smoothly tied to scroll progress. |
| **Emissive Materials** | Uses emissive materials (with subtle bloom when appropriate) for lamps, screens, and glowing accents. |

#### When You Say: *"Clone this / copy this / same animation as / match this"*
| Keyword | Description |
| :--- | :--- |
| **`/reanimate`** | Records the reference site/video/GIF/Lottie, rebuilds the motion in your stack, and verifies frame-by-frame until timing and easing match. |

#### When You Say: *"Make a launch video from this project's code"* or *"`/brag`"*
| Keyword | Description |
| :--- | :--- |
| **`/brag`** | **On-Demand Only:** Reads the current project's codebase directly and renders a short, shareable launch video via HyperFrames. |

---

### Category 2: App Development & Floating Glass UI Keywords

#### When You Say: *"Build an app / dashboard / SaaS UI / mobile app / floating UI / 3D glossy app / glass effect website / glossy effect app"*
| Keyword | Description |
| :--- | :--- |
| **Visual hierarchy** | Establishes clear focal weight, primary-vs-secondary contrast, and unambiguous action priority in every view. |
| **8-point grid system** | Enforces an `8pt` spacing rhythm (`8px, 16px, 24px, 32px, 48px, 64px`) across all padding, gaps, margins, and cards. |
| **Limited 4-size font scale** | Restricts app typography to at most **4 font sizes** (Title, Card Heading, Body, Caption) for clean visual scanning. |
| **Layered floating glass effect** | Styles cards and UI details with translucent glass (`backdrop-filter: blur`), `1px` specular borders, and soft shadows so every element floats over the background. |
| **Ambient background light** | Adds subtle diffused radial ambient light glows behind the app canvas so floating glass layers catch depth and feel premium. |
| **Search expand** | Smoothly expands a compact search pill/icon into a full input bar inside app headers. |
| **Skeleton handoff** | Crossfades loading placeholders cleanly into live app data without layout jump. |
| **Tab pill glide** | Slides a shared active pill smoothly across app view tabs and segmented controls. |
| **Toggle squash** | Adds a tactile spring squash-and-stretch detent to app settings switches. |
| **Origin-aware menu** | Opens context menus and popovers directly from their clicked trigger anchor. |
| **Button to progress** | Morphs form/save buttons into inline progress indicators and completion states. |
| **Toast stack** | Stacks in-app notifications with depth scaling and spring dismiss. |
| **Swipe actions** | Reveals mobile/list row actions via gesture swipe with threshold snap. |
| **Delete collapse** | Smoothly collapses removed rows so remaining items glide into place without jumping. |

---

### Category 3: Network Issue & Edgecase (`network-issue` / `edgecase` — Resilience, Network & Failure Handling Keywords)

#### When You Say: *"Handle network issues / make it production-ready / resilient / reliable / handle edge cases / fix errors"*
| Keyword | Description |
| :--- | :--- |
| **Network switch** | Handles online/offline transitions (Wi-Fi ↔ cellular) and reconnects cleanly without losing unsaved UI state. |
| **Slow internet** | Keeps the UI responsive with progressive loading, `Skeleton handoff`, optimistic updates, and timeout handling. |
| **Restricted Wi-Fi** | Falls back gracefully when captive portals or firewalls block external CDNs, fonts, or WebSockets. |
| **API delays** | Prevents race conditions and frozen screens using non-blocking pending states, debouncing, and `AbortController`. |
| **Provider outages** | Protects flows with circuit-breaker fallbacks, exponential-backoff retries, and clear status banners. |
| **Duplicate payments** | Prevents double charges via idempotency keys, instant submit locking (`Button to progress`), and pending reconciliation. |
| **Expired sessions** | Refreshes tokens silently or prompts re-authentication while preserving current route and unsaved form data. |
| **Missing images** | Uses `onError` fallback placeholders/initials and reserves aspect-ratio boxes to avoid broken icons or layout shift. |
| **Server errors** | Catches `5xx` failures in scoped error boundaries with human-readable recovery actions instead of blank crashes. |
| **Deleted posts** | Handles `404` or stale references with clean tombstone states, redirects, or optimistic-delete rollbacks. |
| **`break-ui` & `fix-layout-shift`** | Stress-tests components with worst-case data (long strings, missing fields, non-Latin text) and eliminates CLS jumps. |

---

### Category 4: `Production Engineering — Fast, Secure, Scalable & Reliable`

#### When You Say: *"Make it fast / secure / scalable / reliable / production-ready / add caching, rate limiting, or observability"*
*(Adds the production engineering checks not already covered in Categories 1–3, complementing `Skeleton handoff`, `Optimistic UI`, `No layout shifts`, `Debounce search`, `API timeouts`, `Circuit breakers`, and `Idempotency keys`.)*

| Pillar | Keyword | Description |
| :--- | :--- | :--- |
| **Fast** | **Redis caching** | Cache hot reads and session/rate-limit state in Redis to cut database latency. |
| **Fast** | **Lazy-load images** | Defer off-screen media (`loading="lazy"`) until near the viewport to keep initial loads fast. |
| **Fast** | **WebP photos** | Serve compressed modern image formats (WebP/AVIF via `next/image`) instead of heavy raw PNG/JPEGs. |
| **Fast** | **Paginate API** | Use cursor or page-size pagination on list endpoints instead of unbounded full-table responses. |
| **Fast** | **Fix N+1 queries** | Batch relational reads (`JOIN` / `include` / DataLoader) instead of querying inside loops. |
| **Fast** | **Brotli compression** | Serve static bundles and API payloads with Brotli (`br`) / gzip compression. |
| **Looks Good** | **Empty states** | Design helpful zero-data states with clear next actions instead of blank containers. |
| **Secure** | **Argon2id passwords** | Hash user passwords with Argon2id (never plain text or weak hashes). |
| **Secure** | **API keys on server** | Keep secrets and third-party API keys strictly in server environment variables, never in client bundles. |
| **Secure** | **RBAC** | Enforce Role-Based Access Control on both server routes/APIs and UI actions. |
| **Secure** | **No SQL injection** | Use parameterized queries / prepared statements / typed ORMs for every database query. |
| **Secure** | **Rate limiting** | Protect auth, search, and mutation endpoints against abuse with per-IP/user rate limits. |
| **Secure** | **Secure cookies** | Set session cookies with `HttpOnly`, `Secure`, and `SameSite` flags. |
| **Scalable** | **Horizontal scaling** | Design services so multiple instances can scale out behind traffic spikes without shared local state. |
| **Scalable** | **Job queue** | Offload heavy emails, media processing, and webhooks to asynchronous background job queues. |
| **Scalable** | **Stateless servers** | Keep app servers stateless (store session/state in DB or Redis) for seamless multi-instance routing. |
| **Scalable** | **Load balancing** | Distribute incoming traffic evenly across healthy server instances with health checks. |
| **Reliable** | **Automated backups** | Schedule automated database snapshots with tested restore verification. |
| **Reliable** | **Structured logs** | Emit JSON structured logs with request IDs for fast debugging and filtering. |
| **Reliable** | **OpenTelemetry** | Instrument distributed traces, spans, and metrics across frontend/API/DB boundaries. |
| **Reliable** | **Integration tests** | Test end-to-end API, database, and auth flows automatically before deploy. |
| **Reliable** | **Auto rollbacks** | Trigger automatic deployment rollbacks when error rates or health checks spike post-release. |
| **Reliable** | **Monitor p95** | Track `p95` latency and error budgets continuously instead of relying on averages. |

---

### Category 5: `3D Interactive Product Anatomy, Scroll & Exploded View`

#### When You Say: *"Show what's inside / product anatomy / exploded view / headphones / smartphone / car / hardware"*
| Keyword | Behavior & Visual Effect |
| :--- | :--- |
| **Full-bleed hero** | Edge-to-edge full-viewport stage where the product fills the frame cleanly (1 dominant headline + 1 primary CTA) instead of a boxed card. |
| **Low-key lighting** | Moody dark studio backdrop with warm directional key/rim lighting, grounded reflections, and high-contrast cream display type + single accent CTA. |
| **Type in the scene** | Oversized bold display typography layered **behind** the foreground hero object so the subject subtly overlaps the lower letter edges for real Z-depth. |
| **Depth of field** | Foreground near-lens blur + soft background falloff keeping the primary hero product tack-sharp while separating depth planes. |
| **Scroll camera** | Scroll-linked camera push and object motion where the behind-object depth text recedes smoothly into the next beat. |
| **Exploded view** | Scroll-driven vertical separation of the object into internal layers/parts with crisp horizontal leader lines and component labels. |

---

### Category 6: `Realistic 3D Natural Environment & Lighting`

#### When You Say: *"Build a realistic 3D environment / natural world / outdoor scene / road with vehicles / forest / lake / mountains / sunset"*
| Keyword | Description |
| :--- | :--- |
| **Displacement** | Heightmap/noise vertex displacement sculpting smooth terrain into natural hills, valleys, roadsides, and mountain peaks. |
| **Procedural textures** | Multi-surface shader/noise materials blending rock, moss, soil, asphalt, and snow dynamically by slope and elevation. |
| **Alpha-cut foliage** | Alpha-tested (`alphaTest`) needle/leaf cards replacing flat low-poly cones with detailed pine needles, trees, and roadside foliage. |
| **Instancing** | GPU `InstancedMesh` rendering thousands of grass blades, wildflowers, rocks, or roadside props at 60fps. |
| **Soft shadows** | Calibrated directional sunlight casting soft, grounded shadows across terrain, vehicles, trees, and structures. |
| **Subsurface scattering** | Translucent backlit light transmission (`transmission` / SSS wrap) so sunlight glows softly through thin petals and leaves from behind. |
| **Planar reflection** | Mirror-like water/puddle reflections (`MeshReflectorMaterial` / planar render target) accurately reflecting terrain, sky, and surroundings. |
| **Animated normals** | Time-driven scrolling normal maps and vertex wind sway making water ripples, grass, and flowers flow naturally. |
| **Volumetric fog** | Layered atmospheric mist and haze (`FogExp2` / volumetric scattering) drifting softly across background valleys, highways, lakes, and horizons. |
| **Bloom** | Selective HDR emissive lights (e.g., cabin windows, headlights, streetlights, lanterns) paired with subtle `<Bloom>` so light sources glow naturally. |
| **Motion blur** | Subtle velocity/camera motion blur on moving subjects (vehicles, characters, skates, fast pans) so motion feels fluid and natural instead of strobing. |
| **Day-to-sunset-to-night *(optional)*** | Example lighting progression transitioning smoothly from daylight → golden-hour sunset → subtle night mode with emissive lights turning on. |

---

## 12. Repository Layout & Maintainer Workflow

```text
frontend-design-skills/
├── README.md
├── INSTALL_PROMPT.md                  # Copy-paste instructions & checklist for AI agents
├── rules/
│   └── frontend-design.md             # Always-on global rule (8 Web + 8 3D standards + skill pointers)
├── memory/
│   └── GEMINI.md                      # Global memory snippet
├── skills/
│   ├── frontend-design/               # Dedicated 8-rule web + 3D skill
│   ├── ui-registries-and-inspiration/ # shadcn registries & animation galleries
│   ├── animated-web-extras/           # On-demand: Lenis, Swiper, LottieFiles, AutoAnimate
│   └── design-and-prototyping/        # On-demand: Figma & Google Stitch
├── manifests/
│   ├── skills.json                    # Upstream skills installed via `npx skills add`
│   ├── plugins.json                   # Recommended Antigravity Marketplace plugins
│   ├── mcp-servers.json               # Auto-merged MCP servers (shadcn, motionsites)
│   ├── mcp-servers.optional.json      # Optional MCP servers (21st.dev, shadcn-ui, React Bits, Stitch)
│   └── components.registries.json     # Next.js components.json registries snippet
└── scripts/
    ├── configure-antigravity.mjs      # Cross-platform installer core
    ├── install.ps1                    # Windows PowerShell entrypoint
    ├── install.sh                     # macOS/Linux bash entrypoint
    └── sync-from-local.ps1            # Maintainer helper: sync local edits back to repo
```

Whenever you update your local `~/.gemini/config/rules/frontend-design.md`, `~/.gemini/GEMINI.md`, or custom local skills on Windows:

```powershell
cd path\to\frontend-design-skills
.\scripts\sync-from-local.ps1
git add .
git commit -m "Update frontend design rules and skills"
git push
```
