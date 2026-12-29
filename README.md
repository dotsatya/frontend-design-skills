# frontend-design-skills

Portable **Frontend Development & Design** setup for **Antigravity** (and compatible AI coding agents like Claude Code, Codex, and Cursor).

Contains your always-on `frontend-design` rule, mandatory 8-principle anti-generic design standards, custom local skills, upstream skill manifest (`npx skills`), frontend MCP server config (`shadcn` + `motionsites`), shadcn component registries, and recommended Antigravity plugins.

> **Scope:** Strictly **frontend development & UI/UX design** only. Non-frontend categories (video, Android, docs, etc.) belong in separate repositories.

---

## Option A — Paste to Your AI Agent (Easiest for Friends)

Copy this repo URL and paste the prompt from [INSTALL_PROMPT.md](./INSTALL_PROMPT.md) directly into Antigravity (or your coding agent):

```text
Clone https://github.com/dotsatya/frontend-design-skills.git into a temporary or scratch folder, follow INSTALL_PROMPT.md, and install all frontend rules, skills, memory, and MCP servers globally on my machine. Then tell me which Antigravity Marketplace plugins to enable.
```

---

## Option B — One-Command Install

Requires **Git** and **Node.js (v18+)**.

### Windows (PowerShell)
```powershell
git clone https://github.com/dotsatya/frontend-design-skills.git
cd frontend-design-skills
.\scripts\install.ps1
```

### macOS / Linux (Bash)
```bash
git clone https://github.com/dotsatya/frontend-design-skills.git
cd frontend-design-skills
chmod +x scripts/install.sh
./scripts/install.sh
```

### What the installer configures
1. **Always-On Rule:** Copies `rules/frontend-design.md` to `~/.gemini/config/rules/frontend-design.md` (`trigger: always_on`).
2. **Global Memory:** Safely merges `memory/GEMINI.md` into `~/.gemini/GEMINI.md` inside `<!-- frontend-design-skills:start/end -->` markers without overwriting your existing notes.
3. **Custom Local Skills:** Installs `skills/frontend-design` and `skills/ui-registries-and-inspiration` into `~/.gemini/config/skills/` and `~/.agents/skills/`.
4. **Upstream Frontend Skills (`npx skills add`):** Installs all skills listed in `manifests/skills.json` (UI/UX Pro Max, Impeccable, Emil Kowalski motion/polish skills, Framer Motion, GSAP, Three.js, Playwright `webapp-testing`, Convex components) and applies the 8-rule standards header to `ui-ux-pro-max` and `ui-styling`.
5. **Frontend MCP Servers:** Merges `shadcn` and `motionsites` into `~/.gemini/antigravity/mcp_config.json` (preserving existing MCP servers and creating a `.bak` backup).
6. **Plugins:** Prints the Marketplace plugin IDs from `manifests/plugins.json` (`superpowers`, `modern-web-guidance-plugin`, `chrome-devtools-plugin`, `clerk`, `supabase`) so you can enable them in Antigravity's Plugins tab.

---

## The 8 Mandatory Design Standards (Always Active)

1. **Visual Hierarchy:** One dominant headline (`<h1>`) and **one primary CTA** per hero; zero visual clutter or competing hero buttons.
2. **12-Column Grid:** Strict `grid-cols-12` alignment and consistent spacing across **all** breakpoints.
3. **Type Scale:** Clean **3-tier** scale (**Display/Heading**, **Body**, **Label/Meta**) only.
4. **One Accent Color:** Single primary accent color; neutral, quiet surfaces, borders, and secondary text.
5. **WebGL / Interactive Hero:** Where appropriate, interactive 3D/WebGL or high-craft visual centerpiece in the hero instead of static boxes.
6. **Staggered Reveal:** Staggered entrance animations (letter-by-letter, word-by-word, or element-by-element) for headings and key content.
7. **Scroll-Linked Motion:** Meaningful transitions (lighting shifts, parallax, section morphs) bound directly to scroll progress via GSAP ScrollTrigger or Framer Motion.
8. **Micro-Interactions:** Tactile hover and active feedback (magnetic pull, light sweep, scale, or state transition) on every button, card, and link.

---

## The 8 Mandatory 3D / WebGL Rendering Standards (Three.js / R3F)

1. **Procedural Geometry:** Sculpt curved, detailed meshes mathematically in code rather than leaving raw box/cylinder primitives.
2. **PBR Materials:** Use `MeshPhysicalMaterial` / `MeshStandardMaterial` with calibrated roughness, metalness, clearcoat, glass transmission, and chrome reflections.
3. **GPU Instancing:** Use `InstancedMesh` for repeated environment elements (trees, grass, particles, props) to maintain 60fps performance.
4. **Procedural Textures:** Generate surface detail (roads, gravel, noise, roughness maps) procedurally via shaders or canvas textures instead of flat colors.
5. **Shadow Mapping:** Enable soft shadow maps with directional lighting angled to cast natural, grounded shadows.
6. **Depth of Field:** Apply subtle post-processing Depth of Field so the primary 3D subject is sharp and the background falls off softly.
7. **Scroll Animation:** Choreograph camera paths and 3D object reveals/assemblies tied smoothly to scroll progress.
8. **Emissive Materials:** Use emissive properties (paired with subtle bloom when appropriate) for lamps, headlights, screens, and glowing accents.

---

## Repository Layout

```text
frontend-design-skills/
├── README.md
├── INSTALL_PROMPT.md                  # Copy-paste instructions & checklist for AI agents
├── rules/
│   └── frontend-design.md             # Always-on global rule (8 standards + stack + skill pointers)
├── memory/
│   └── GEMINI.md                      # Global memory snippet
├── skills/
│   ├── frontend-design/SKILL.md       # Dedicated 8-rule anti-generic skill
│   └── ui-registries-and-inspiration/ # shadcn registries & animation galleries skill
├── manifests/
│   ├── skills.json                    # Upstream frontend skills installed via `npx skills add`
│   ├── plugins.json                   # Recommended Antigravity Marketplace frontend plugins
│   ├── mcp-servers.json               # Frontend MCP servers (shadcn, motionsites)
│   └── components.registries.json     # Next.js components.json registries snippet
└── scripts/
    ├── configure-antigravity.mjs      # Cross-platform installer core
    ├── install.ps1                    # Windows PowerShell entrypoint
    ├── install.sh                     # macOS/Linux bash entrypoint
    └── sync-from-local.ps1            # Maintainer helper: sync local edits back to this repo
```

---

## Updating This Repository (Maintainer Workflow)

Whenever you update your local `~/.gemini/config/rules/frontend-design.md`, `~/.gemini/GEMINI.md`, or local frontend skills on Windows:

```powershell
cd path\to\frontend-design-skills
.\scripts\sync-from-local.ps1
git add .
git commit -m "Update frontend design rules and skills"
git push
```
