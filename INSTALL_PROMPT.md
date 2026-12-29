# Agent Installation Guide (`frontend-design-skills`)

If a user gives you this repository (`https://github.com/dotsatya/frontend-design-skills.git`) and asks you to set up their frontend development rules, skills, plugins, and MCP servers, follow these steps exactly.

## 1. Run the Installer Script

From the root of the cloned `frontend-design-skills` repository:

- **Windows (PowerShell):**
  ```powershell
  .\scripts\install.ps1
  ```
- **macOS / Linux:**
  ```bash
  chmod +x ./scripts/install.sh && ./scripts/install.sh
  ```

This automatically:
1. Installs `rules/frontend-design.md` to `~/.gemini/config/rules/frontend-design.md` (`trigger: always_on`).
2. Installs local custom skills (`skills/frontend-design`, `skills/ui-registries-and-inspiration`, `skills/animated-web-extras`, `skills/design-and-prototyping`) to `~/.gemini/config/skills/` and `~/.agents/skills/`.
3. Installs all upstream frontend skills listed in `manifests/skills.json` globally via `npx --yes skills add <source> --skill ... -g -y` and links them into `~/.gemini/config/skills/`.
4. Applies the 8 mandatory design standards section to `ui-ux-pro-max`, `ui-styling`, `threejs-fundamentals`, and `threejs-react-three-fiber`.
5. Merges `memory/GEMINI.md` into `~/.gemini/GEMINI.md` cleanly using markers.
6. Merges `manifests/mcp-servers.json` (`shadcn` and `motionsites`) into `~/.gemini/antigravity/mcp_config.json` without overwriting existing entries.

## 2. Install Recommended Antigravity Plugins

Read `manifests/plugins.json`. For each plugin not already installed/enabled in the user's Antigravity Plugins panel:
- `antigravity-plugins-partners/plugin/superpowers`
- `antigravity-plugins-official/plugin/modern-web-guidance-plugin`
- `antigravity-plugins-official/plugin/chrome-devtools-plugin`
- `antigravity-plugins-partners/plugin/figma`
- `antigravity-plugins-official/plugin/stitch`
- `antigravity-plugins-partners/plugin/clerk`
- `antigravity-plugins-partners/plugin/supabase`

In Antigravity chat, suggest any missing plugins using `<plugin-card catalog-id="<id>"></plugin-card>` so the user can add them in one click.

## 3. Verify Installation

Confirm that:
- `~/.gemini/config/rules/frontend-design.md` exists and contains `trigger: always_on`.
- `~/.gemini/config/skills/frontend-design/SKILL.md` and `~/.gemini/config/skills/ui-registries-and-inspiration/SKILL.md` exist.
- Upstream skills from `manifests/skills.json` appear under `~/.agents/skills/` and `~/.gemini/config/skills/`.
- `~/.gemini/antigravity/mcp_config.json` contains `shadcn` and `motionsites`.
