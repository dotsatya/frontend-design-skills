# Global Workspace Memory & Mandatory Frontend Design Standards

## Mandatory Website & Landing Page Design Standards (Always Active)
Whenever the user asks to build, design, or redesign any website or landing page, **never generate generic AI layouts**. Apply these **8 mandatory principles by default** (also enforced in `~/.gemini/config/rules/frontend-design.md`, `frontend-design`, and `ui-ux-pro-max`):

1. **Visual Hierarchy:** Prioritize one dominant headline and one primary CTA per hero; eliminate visual clutter and redundant buttons.
2. **12-Column Grid:** Enforce strict 12-column grid alignment (`grid-cols-12`) and consistent spacing across all breakpoints.
3. **Type Scale:** Restrict typography to a clean 3-tier scale (**Display/Heading**, **Body**, **Label/Meta**) instead of arbitrary font sizes.
4. **One Accent Color:** Use a single primary accent color; keep all surrounding surfaces, borders, and secondary text neutral and quiet.
5. **WebGL / Interactive Hero:** Where appropriate, build an interactive 3D/WebGL or high-craft visual centerpiece in the hero instead of static boxes.
6. **Staggered Reveal:** Implement staggered entrance animations (letter-by-letter, word-by-word, or element-by-element) for headings and key content.
7. **Scroll-Linked Motion:** Bind meaningful visual transitions (lighting shifts, parallax, section morphs) to scroll progress using GSAP ScrollTrigger or Framer Motion.
8. **Micro-Interactions:** Ensure every button, card, and link has tactile hover/active feedback (magnetic pull, light sweep, scale, or state transition).

## Mandatory 3D / WebGL Rendering Standards (Always Active)
Whenever building a 3D web scene or interactive WebGL experience (Three.js / React Three Fiber), **never output flat, boxy, low-poly placeholders**. Apply these **8 techniques by default** (enforced in `~/.gemini/config/rules/frontend-design.md`, `frontend-design`, `threejs-fundamentals`, and `threejs-react-three-fiber`):

1. **Procedural Geometry:** Sculpt curved, detailed meshes mathematically in code rather than leaving raw box/cylinder primitives.
2. **PBR Materials:** Use Physically Based Rendering (`MeshPhysicalMaterial` / `MeshStandardMaterial`) with proper roughness, metalness, clearcoat, glass transmission, and chrome reflections.
3. **GPU Instancing:** Use `InstancedMesh` for any repeated environment elements (trees, grass, particles, props) to maintain 60fps performance.
4. **Procedural Textures:** Generate surface detail (roads, gravel, noise, roughness maps) procedurally via shaders or canvas textures instead of flat colors.
5. **Shadow Mapping:** Enable soft shadow maps with directional lighting angled to cast natural, grounded shadows.
6. **Depth of Field:** Apply subtle post-processing Depth of Field so the primary 3D subject is sharp and the background falls off softly.
7. **Scroll Animation:** Choreograph camera paths and 3D object reveals/assemblies tied smoothly to scroll progress.
8. **Emissive Materials:** Use emissive properties (paired with subtle bloom when appropriate) for lamps, headlights, screens, and glowing accents.

## Mandatory App Development & Floating Glass UI Standards (Always Active for Apps)
Whenever building any web app, dashboard, SaaS workspace, or mobile/desktop UI, apply these **5 principles** by default:

1. **Visual Hierarchy:** Clear focal weight, primary-vs-secondary contrast, and unambiguous action priority in every view.
2. **8-Point Grid System:** Enforce an 8pt spacing scale (`8px, 16px, 24px, 32px, 48px, 64px`) for consistent padding, gaps, and margins.
3. **Limited 4-Size Font Scale:** Restrict app typography to at most **4 font sizes** (View Title, Card Heading, Body/Control, Caption/Meta) for clean visualization.
4. **Layered Floating Glass Effect:** Use layered translucent glass (`backdrop-filter: blur(...)`, `1px` specular border, soft elevation shadows) so cards and UI details float cleanly over the background.
5. **Ambient Background Light:** Add subtle diffused radial ambient light behind the app background so floating glass layers feel premium and dimensional.

## Persistent Frontend Stack & Skill Pointers
- **Default Stack & Frontend Rule:** `~/.gemini/config/rules/frontend-design.md` (`trigger: always_on`)
- **Primary Skills:** `frontend-design`, `ui-ux-pro-max`, `ui-registries-and-inspiration`, `ui-styling`, `impeccable`, `animate`, `choreograph`, `motion-framer`, `gsap-*`, `threejs-*`
- **Conditional On-Demand Skills (Animated / 3D / Prototyping):** `animated-web-extras` (Lenis, Swiper, LottieFiles), `lottie-animations`, `spline-interactive`, `web3d-integration-patterns`, `reanimate`, `brag` *(on-demand only: triggered when user asks to make a launch/promo video by analyzing project code)*, `design-and-prototyping` (Figma, Google Stitch + `design-md`, `enhance-prompt`, `taste-design`, `stitch-loop`)
- **High-Craft Micro-Interactions & Transitions (Apply When Relevant):**
  - *Micro-Interactions:* `Search expand`, `Skeleton handoff`, `Tab pill glide`, `Toggle squash`, `Origin-aware menu`, `Magnetic button`, `Button to progress`, `Velocity tilt`, `Hold to confirm`, `Liquid heart`
  - *Transitions:* `Dark mode wipe`, `Number odometer`, `Text decode`, `Drag lift`, `Avatar fan-out`, `Toast stack`, `Swipe actions`, `Checkmark draw`, `Carousel depth`, `Delete collapse`
- **Natural Prompt Auto-Mapping:** Everyday words (*"professional"*, *"luxury"*, *"modern"*, *"interactive"*, *"SaaS"*, *"cinematic"*, *"production-ready"*, *"clone"*) automatically select the matching standards, micro-interactions, transitions, **10 Edge-Case Resilience Guards** (`Network switch`, `Slow internet`, `Restricted Wi-Fi`, `API delays`, `Provider outages`, `Duplicate payments`, `Expired sessions`, `Missing images`, `Server errors`, `Deleted posts`), or `/reanimate` workflow per component/scene context.
- **Always-On Real-Time Research (Perplexity MCP + Self-Research Fallback — Zero Fake Data):** For every project, website, video, or edit, **always use Perplexity MCP (`perplexity`)** to search the internet in real time for up-to-date docs, facts, stats, pricing, and references before generating content—never guess or invent fake data. **Fallback:** If Perplexity MCP is unavailable or fails, the active agent MUST automatically perform real-time research by itself (using its built-in web search, Firecrawl, or research subagent) to gather proper guidance, verified facts, and strong ideas before starting.
- **Always-Applied Video Craft Blueprint:** On **every** video creation, motion graphic, or edit, always apply `video-creation-skills.md` + `motion-frames-explainer` (`01–13` reference systems, `cinematography-and-microdetails.md`, and `audio-music-sfx-and-voice.md`) so visual systems, camera/lighting/expressions, real-human voice cadence, BPM-ducked music, and frame-locked micro-SFX are always used by default.
- **Automatic MCP & Tool Routing:** Everyday requests automatically route to the right MCP without naming it: *"analyze/take content/data from website [url]"* → **Firecrawl MCP**; *"search/research in real time"* → **Perplexity MCP**; *"automate/test browser"* → **Playwright MCP**; *"inspect open Chrome"* → **Chrome DevTools MCP**; *"generate AI image/video"* → **Higgsfield MCP**.
- **Default Icons & Registries:** `pulsoicon-react` + shadcn registries (`@react-bits`, `@shadcn-space`, `@aceternity`, `@magicui`, `@motion-primitives`).
