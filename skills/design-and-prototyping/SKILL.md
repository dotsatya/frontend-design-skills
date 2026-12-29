---
name: design-and-prototyping
description: Use when starting a website from Figma designs or Google Stitch AI UI generations, syncing DESIGN.md tokens, or converting visual prototypes into Next.js/React code.
---

# Design & Prototyping (Figma & Google Stitch)

Load this skill **only** when the user shares a Figma design, starts from Google Stitch, or asks to prototype / convert visual mockups into frontend code. Translated code must still uphold all 8 mandatory website design standards unless the user explicitly overrides one.

## 1. Figma (`https://www.figma.com/`)
- **Plugin:** Antigravity **Figma** plugin (`antigravity-plugins-partners/plugin/figma`) for reading frames, variables/tokens, Code Connect component mappings, and assets.
- **Workflow:**
  1. Extract design tokens (colors, 3-tier typography scale, spacing) into CSS custom properties / Tailwind `@theme` before building components.
  2. Map UI primitives to `shadcn/ui` + `pulsoicon-react`, enforcing `grid-cols-12` alignment across breakpoints and tactile hover/active micro-interactions.
  3. *(Note: For video projects using Figma in HyperFrames, use the separate `figma` skill instead.)*

## 2. Google Stitch (`https://stitch.withgoogle.com/`)
- **Plugin & Skills:** Antigravity **Stitch Design** plugin (`antigravity-plugins-official/plugin/stitch`) + `google-labs-code/stitch-skills` (`design-md`, `enhance-prompt`, `taste-design`, `stitch-loop`).
- **Optional Remote MCP (requires `STITCH_API_KEY` from Stitch Settings):**
  ```json
  "stitch": {
    "url": "https://stitch.googleapis.com/mcp",
    "env_http_headers": { "X-Goog-Api-Key": "STITCH_API_KEY" }
  }
  ```
- **Workflow:**
  1. Use `enhance-prompt` / `taste-design` when generating screens in Stitch so generated layouts enforce strict typography, single accent color, and asymmetric 12-col craft.
  2. Use `design-md` to synthesize `DESIGN.md` tokens from Stitch screens, then implement in Next.js + Tailwind + Motion/GSAP with staggered reveals and scroll-linked transitions.
