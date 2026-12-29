---
name: ui-registries-and-inspiration
description: Global reference for third-party animated shadcn/ui component registries (React Bits, Shadcn Space, Aceternity UI, Magic UI, Motion Primitives) and web animation inspiration galleries (MotionSites, 21st.dev, Godly, GSAP Showcase). Use when scaffolding Next.js/React pages, choosing animated UI components, registering components.json registries, or analyzing animation and scroll-driven layout ideas.
---

# UI Registries & Animation Inspiration

Always draw animated UI blocks, components, and scroll/layout direction from these configured registries and curated inspiration sites before building generic components from scratch.

> **Note:** These component libraries use the copy-paste **shadcn registry** model (not standalone global npm packages). Register them in each project's `components.json` and install individual components on demand with `npx shadcn@latest add @<registry>/<component>`.

## 1. shadcn Component Registries (`components.json`)

```json
"registries": {
  "@react-bits": "https://reactbits.dev/r/{name}.json",
  "@shadcn-space": "https://shadcnspace.com/r/{name}.json",
  "@aceternity": "https://ui.aceternity.com/registry/{name}.json",
  "@magicui": "https://magicui.design/r/{name}.json",
  "@motion-primitives": "https://motion-primitives.com/c/{name}.json"
}
```

| Registry | Website | GitHub Repo | Best For | Example CLI Command |
| :--- | :--- | :--- | :--- | :--- |
| `shadcn/ui` | https://ui.shadcn.com/ | https://github.com/shadcn-ui/ui | Accessible Radix UI primitives & base design system (`shadcn` MCP) | `npx shadcn@latest add button` |
| `@react-bits` | https://reactbits.dev/ | https://github.com/DavidHDev/react-bits | Hero backgrounds, animated headlines, interactive cards, WebGL/shader effects | `npx shadcn@latest add @react-bits/<name>` |
| `@shadcn-space` | https://shadcnspace.com/ | https://github.com/shadcnspace/shadcnspace | Ready-made shadcn blocks, hero/pricing/feature sections, dashboards | `npx shadcn@latest add @shadcn-space/hero-01` |
| `@aceternity` | https://ui.aceternity.com/ | — | Dramatic scroll parallax, 3D cards, bento grids, spotlight & beam effects | `npx shadcn@latest add @aceternity/bento-grid` |
| `@magicui` | https://magicui.design/ | https://github.com/magicuidesign/magicui | Landing page sections, marquees, animated beams, borders, micro-interactions | `npx shadcn@latest add @magicui/marquee` |
| `@motion-primitives` | https://motion-primitives.com/ | https://github.com/ibelick/motion-primitives | Clean Framer Motion building blocks, text effects, morphing dialogs, scroll reveals | `npx shadcn@latest add @motion-primitives/text-effect` |

## 2. Animation, 3D & Layout Inspiration Galleries

Use these sites to study real-world scroll choreography, 3D storytelling, pacing, and non-generic layouts before designing or building pages:

| Site | URL | Best For |
| :--- | :--- | :--- |
| **MotionSites** | https://motionsites.ai/ | Full animated website sections, templates, and prompts (`motionsites` MCP) |
| **21st.dev** | https://21st.dev/ | Animated React/Tailwind component & website collection (optional `@21st-dev/magic` MCP) |
| **Lumette AI** *(paid)* | https://lumette.ai/ | Paid cinematic 3D website kits (Three.js/WebGL + scroll storytelling) and interactive UI blocks |
| **Godly** | https://godly.website/ | Curated showcase of modern, heavily animated websites (fashion, creative portfolios, scroll storytelling) |
| **GSAP Showcase** | https://gsap.com/showcase | Real-world ScrollTrigger sites, horizontal row reveals, pinned timelines, and e-commerce motion |

## 3. Mandatory 8 Design Standards
Before choosing components, enforce these non-negotiable defaults on every website or landing page (never generate generic AI layouts):
1. **Visual Hierarchy:** One dominant headline and one primary CTA per hero; eliminate visual clutter and redundant buttons.
2. **12-Column Grid:** Strict `grid-cols-12` alignment and consistent spacing across all breakpoints.
3. **Type Scale:** Strictly 3 tiers (**Display/Heading**, **Body**, **Label/Meta**) instead of arbitrary font sizes.
4. **One Accent Color:** One single primary accent color; keep surrounding surfaces, borders, and secondary text neutral and quiet.
5. **WebGL / Interactive Hero:** Where appropriate, use interactive 3D/WebGL (`@react-bits`, Three.js/R3F, custom shaders) or a high-craft interactive centerpiece instead of static boxes.
6. **Staggered Reveal:** Staggered letter/word/element entrance animations (`@motion-primitives/text-effect`, Motion `staggerChildren`, GSAP `SplitText`/staggers) for headings and key content.
7. **Scroll-Linked Motion:** Bind lighting shifts, parallax, or section morphs to scroll progress via GSAP ScrollTrigger (`scrub`) or Framer Motion (`useScroll`/`useTransform`).
8. **Micro-Interactions:** Every button, card, and link gets tactile hover/active feedback (magnetic pull, light sweep, scale, or state transition).

## 4. Workflow
1. Ensure the project's `components.json` includes the `registries` block above (auto-initialize shadcn if missing in a Next.js + Tailwind project).
2. Check **MotionSites** (MCP + site), **21st.dev**, **Godly**, or **GSAP Showcase** when designing hero sections, scroll storytelling, or horizontal/pinned layouts.
3. Pull matching components via `npx shadcn@latest add @<registry>/<name>` and install any required peer dependencies (`motion`, `gsap`, `three`, etc.).
4. Use `pulsoicon-react` for UI icons by default instead of adding duplicate icon libraries unless a component explicitly requires `lucide-react`.
