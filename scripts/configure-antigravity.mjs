#!/usr/bin/env node
/**
 * Cross-platform installer for dotsatya/frontend-design-skills.
 * Installs frontend rules, local custom skills, upstream skills (via `npx skills`),
 * global memory block, and frontend MCP server entries for Antigravity & compatible agents.
 */

import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");

const args = process.argv.slice(2);
const hasFlag = (flag) => args.includes(flag);
const getArgValue = (flag) => {
  const idx = args.indexOf(flag);
  return idx !== -1 && idx + 1 < args.length ? args[idx + 1] : null;
};

const SKIP_UPSTREAM = hasFlag("--skip-upstream");
const SKIP_MCP = hasFlag("--skip-mcp");
const SKIP_MEMORY = hasFlag("--skip-memory");
const DRY_RUN = hasFlag("--dry-run");
const HOME_DIR = path.resolve(getArgValue("--target-home") || os.homedir());

const GEMINI_DIR = path.join(HOME_DIR, ".gemini");
const GEMINI_RULES_DIR = path.join(GEMINI_DIR, "config", "rules");
const GEMINI_SKILLS_DIR = path.join(GEMINI_DIR, "config", "skills");
const AGENTS_SKILLS_DIR = path.join(HOME_DIR, ".agents", "skills");
const MCP_CONFIG_PATH = path.join(GEMINI_DIR, "antigravity", "mcp_config.json");
const GEMINI_MD_PATH = path.join(GEMINI_DIR, "GEMINI.md");

const UI_UX_SECTION = `## Mandatory Website & Landing Page Design Standards (User Defaults)

When building or redesigning any website or landing page, **never generate generic AI layouts**. Apply these 8 non-negotiable standards by default (superseding any looser template/CSV suggestions unless the user explicitly overrides one):

1. **Visual Hierarchy:** One dominant headline and **one primary CTA** per hero; eliminate visual clutter and redundant buttons.
2. **12-Column Grid:** Enforce strict **12-column grid alignment** (\`grid-cols-12\`) and consistent spacing across all breakpoints.
3. **Type Scale:** Restrict typography strictly to a **3-tier scale** (**Display/Heading**, **Body**, **Label/Meta**) instead of arbitrary intermediate font sizes.
4. **One Accent Color:** Use **a single primary accent color**; keep all surrounding surfaces, borders, and secondary text neutral and quiet.
5. **WebGL / Interactive Hero:** Where appropriate, build an interactive **3D/WebGL** or high-craft visual centerpiece in the hero instead of static boxes.
6. **Staggered Reveal:** Implement **staggered entrance animations** (letter-by-letter, word-by-word, or element-by-element) for headings and key content.
7. **Scroll-Linked Motion:** Bind meaningful visual transitions (lighting shifts, parallax, section morphs) to **scroll progress** using GSAP ScrollTrigger or Framer Motion.
8. **Micro-Interactions:** Ensure **every button, card, and link** has tactile hover/active feedback (magnetic pull, light sweep, scale, or state transition).`;

const UI_STYLING_SECTION = `### Mandatory Website & Landing Page Defaults (8 Rules)
When styling websites or landing pages, enforce: (1) one dominant headline + **one primary CTA** per hero with zero clutter; (2) strict **12-column grid** (\`grid-cols-12\`) across all breakpoints; (3) clean **3-tier type scale** (Display/Heading, Body, Label/Meta) only; (4) **one primary accent color** with neutral, quiet surfaces/borders/secondary text; (5) interactive **3D/WebGL** or high-craft hero centerpiece where appropriate instead of static boxes; (6) **staggered reveal** animations on headings/key content; (7) **scroll-linked motion** via GSAP ScrollTrigger or Framer Motion; (8) **tactile hover/active micro-interactions** on every button, card, and link.`;

const THREEJS_SECTION = `## Mandatory 3D / WebGL Rendering Standards (User Defaults)

Whenever building a 3D web scene or interactive WebGL experience, **never output flat, boxy, low-poly placeholders**. Apply these 8 technical techniques by default:

1. **Procedural Geometry:** Sculpt curved, detailed meshes mathematically in code (\`ExtrudeGeometry\`, \`LatheGeometry\`, \`TubeGeometry\`, \`CatmullRomCurve3\`, vertex displacement, bevels) rather than leaving raw box/cylinder primitives.
2. **PBR Materials:** Use \`MeshPhysicalMaterial\` / \`MeshStandardMaterial\` with proper roughness, metalness, clearcoat, glass transmission, and chrome reflections.
3. **GPU Instancing:** Use \`InstancedMesh\` for any repeated environment elements (trees, grass, particles, props) to maintain 60fps performance.
4. **Procedural Textures:** Generate surface detail (roads, gravel, noise, roughness maps) procedurally via shaders or canvas textures instead of flat colors.
5. **Shadow Mapping:** Enable soft shadow maps with directional lighting angled to cast natural, grounded shadows.
6. **Depth of Field:** Apply subtle post-processing Depth of Field so the primary 3D subject is sharp and the background falls off softly.
7. **Scroll Animation:** Choreograph camera paths and 3D object reveals/assemblies tied smoothly to scroll progress.
8. **Emissive Materials:** Use emissive properties (paired with subtle bloom when appropriate) for lamps, headlights, screens, and glowing accents.`;

function log(msg) {
  console.log(msg);
}

function ensureDir(dirPath) {
  if (!DRY_RUN) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function copyDirRecursive(src, dest) {
  if (DRY_RUN) return;
  fs.cpSync(src, dest, { recursive: true, force: true });
}

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function installRule() {
  const src = path.join(REPO_ROOT, "rules", "frontend-design.md");
  const dest = path.join(GEMINI_RULES_DIR, "frontend-design.md");
  ensureDir(GEMINI_RULES_DIR);
  if (!DRY_RUN) {
    fs.copyFileSync(src, dest);
  }
  log(`[ok] Installed always-on rule -> ${dest}`);
}

function installLocalSkills(localSkills) {
  for (const skillName of localSkills) {
    const srcDir = path.join(REPO_ROOT, "skills", skillName);
    if (!fs.existsSync(srcDir)) {
      throw new Error(`Missing local skill directory: ${srcDir}`);
    }
    const geminiDest = path.join(GEMINI_SKILLS_DIR, skillName);
    const agentsDest = path.join(AGENTS_SKILLS_DIR, skillName);
    ensureDir(GEMINI_SKILLS_DIR);
    ensureDir(AGENTS_SKILLS_DIR);
    copyDirRecursive(srcDir, geminiDest);
    copyDirRecursive(srcDir, agentsDest);
    log(`[ok] Installed local skill '${skillName}' -> ${geminiDest} & ${agentsDest}`);
  }
}

function installUpstreamSkills(upstreamPackages) {
  if (SKIP_UPSTREAM) {
    log("[skip] Skipping upstream skill installation (--skip-upstream)");
    return;
  }

  const npxCmd = process.platform === "win32" ? "npx.cmd" : "npx";
  for (const pkg of upstreamPackages) {
    log(`\n[install] ${pkg.category} (${pkg.source}): ${pkg.skills.join(", ")}`);
    const cliArgs = ["--yes", "skills", "add", pkg.source, "--skill", ...pkg.skills, "-g", "-y"];
    if (pkg.rename && pkg.skills.length === 1) {
      cliArgs.push("--rename", pkg.rename);
    }
    if (DRY_RUN) {
      log(`  [dry-run] ${npxCmd} ${cliArgs.join(" ")}`);
      continue;
    }
    const res = spawnSync(npxCmd, cliArgs, {
      stdio: "inherit",
      env: { ...process.env, HOME: HOME_DIR, USERPROFILE: HOME_DIR },
    });
    if (res.status !== 0) {
      console.warn(`[warn] 'skills add ${pkg.source}' exited with status ${res.status}. Continuing...`);
    }
  }
}

function linkAgentsSkillsToGemini(upstreamPackages) {
  if (DRY_RUN) return;
  ensureDir(GEMINI_SKILLS_DIR);
  const allUpstream = upstreamPackages.flatMap((p) =>
    p.rename && p.skills.length === 1 ? [p.rename] : p.skills
  );
  for (const skillName of allUpstream) {
    const agentSkillPath = path.join(AGENTS_SKILLS_DIR, skillName);
    const geminiSkillPath = path.join(GEMINI_SKILLS_DIR, skillName);
    if (fs.existsSync(agentSkillPath) && !fs.existsSync(geminiSkillPath)) {
      try {
        const type = process.platform === "win32" ? "junction" : "dir";
        fs.symlinkSync(agentSkillPath, geminiSkillPath, type);
      } catch {
        copyDirRecursive(agentSkillPath, geminiSkillPath);
      }
    }
  }
}

function patchSkillIfPresent(skillName, marker, anchor, replacement) {
  const candidates = [
    path.join(GEMINI_SKILLS_DIR, skillName, "SKILL.md"),
    path.join(AGENTS_SKILLS_DIR, skillName, "SKILL.md"),
  ];
  for (const filePath of candidates) {
    if (!fs.existsSync(filePath)) continue;
    const content = fs.readFileSync(filePath, "utf8");
    if (content.includes(marker)) continue;
    if (!content.includes(anchor)) continue;
    if (!DRY_RUN) {
      fs.writeFileSync(filePath, content.replace(anchor, replacement), "utf8");
    }
    log(`[ok] Applied 8-rule standards header -> ${filePath}`);
  }
}

function mergeMemory() {
  if (SKIP_MEMORY) {
    log("[skip] Skipping GEMINI.md memory merge (--skip-memory)");
    return;
  }
  const srcPath = path.join(REPO_ROOT, "memory", "GEMINI.md");
  const snippet = fs.readFileSync(srcPath, "utf8").trim();
  const startMarker = "<!-- frontend-design-skills:start -->";
  const endMarker = "<!-- frontend-design-skills:end -->";
  const block = `${startMarker}\n${snippet}\n${endMarker}`;

  ensureDir(GEMINI_DIR);
  let nextContent = `${block}\n`;

  if (fs.existsSync(GEMINI_MD_PATH)) {
    const existing = fs.readFileSync(GEMINI_MD_PATH, "utf8");
    const trimmed = existing.trim();
    if (!trimmed) {
      nextContent = `${block}\n`;
    } else if (existing.includes(startMarker) && existing.includes(endMarker)) {
      nextContent = existing.replace(
        new RegExp(`${startMarker}[\\s\\S]*?${endMarker}`, "m"),
        block
      );
    } else if (trimmed === snippet) {
      nextContent = `${block}\n`;
    } else {
      nextContent = `${trimmed}\n\n${block}\n`;
    }
  }

  if (!DRY_RUN) {
    fs.writeFileSync(GEMINI_MD_PATH, nextContent, "utf8");
  }
  log(`[ok] Updated global memory -> ${GEMINI_MD_PATH}`);
}

function mergeMcpServers() {
  if (SKIP_MCP) {
    log("[skip] Skipping MCP server merge (--skip-mcp)");
    return;
  }
  const template = readJson(path.join(REPO_ROOT, "manifests", "mcp-servers.json"));
  ensureDir(path.dirname(MCP_CONFIG_PATH));

  let current = { mcpServers: {} };
  if (fs.existsSync(MCP_CONFIG_PATH)) {
    try {
      current = readJson(MCP_CONFIG_PATH);
      if (!current.mcpServers || typeof current.mcpServers !== "object") {
        current.mcpServers = {};
      }
      if (!DRY_RUN) {
        fs.copyFileSync(MCP_CONFIG_PATH, `${MCP_CONFIG_PATH}.bak`);
      }
    } catch {
      console.warn(`[warn] Could not parse existing ${MCP_CONFIG_PATH}; skipping MCP merge to avoid overwriting.`);
      return;
    }
  }

  let added = [];
  for (const [name, cfg] of Object.entries(template.mcpServers || {})) {
    if (!current.mcpServers[name]) {
      current.mcpServers[name] = cfg;
      added.push(name);
    }
  }

  if (!DRY_RUN) {
    fs.writeFileSync(MCP_CONFIG_PATH, JSON.stringify(current, null, 2) + "\n", "utf8");
  }
  log(`[ok] MCP config ready -> ${MCP_CONFIG_PATH} (added: ${added.length ? added.join(", ") : "already present"})`);
}

function printPluginsSummary(pluginsManifest) {
  log("\n=== Recommended Antigravity Frontend Plugins (Install in Plugins / Marketplace) ===");
  for (const plugin of pluginsManifest.plugins) {
    log(`  - ${plugin.name}: ${plugin.marketplaceId}`);
    log(`    ${plugin.purpose}`);
  }
}

function main() {
  const skillsManifest = readJson(path.join(REPO_ROOT, "manifests", "skills.json"));
  const pluginsManifest = readJson(path.join(REPO_ROOT, "manifests", "plugins.json"));

  log(`Target home: ${HOME_DIR}${DRY_RUN ? " (DRY RUN)" : ""}`);
  installRule();
  installLocalSkills(skillsManifest.localSkills);
  installUpstreamSkills(skillsManifest.upstreamPackages);
  linkAgentsSkillsToGemini(skillsManifest.upstreamPackages);

  patchSkillIfPresent(
    "ui-ux-pro-max",
    "## Mandatory Website & Landing Page Design Standards",
    "## Rule Categories by Priority",
    `${UI_UX_SECTION}\n\n## Rule Categories by Priority`
  );
  patchSkillIfPresent(
    "ui-styling",
    "### Mandatory Website & Landing Page Defaults (8 Rules)",
    "### Component Layer: shadcn/ui",
    `${UI_STYLING_SECTION}\n\n### Component Layer: shadcn/ui`
  );
  patchSkillIfPresent(
    "threejs-fundamentals",
    "## Mandatory 3D / WebGL Rendering Standards",
    "## Quick Start",
    `${THREEJS_SECTION}\n\n## Quick Start`
  );
  patchSkillIfPresent(
    "threejs-react-three-fiber",
    "## Mandatory 3D / WebGL Rendering Standards",
    "## Quick Start",
    `${THREEJS_SECTION}\n\n## Quick Start`
  );

  mergeMemory();
  mergeMcpServers();
  printPluginsSummary(pluginsManifest);
  log("\nDone! Restart or open a new Antigravity chat to use all frontend rules & skills.");
}

main();
