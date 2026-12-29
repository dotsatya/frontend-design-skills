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

## Persistent Frontend Stack & Skill Pointers
- **Default Stack & Frontend Rule:** `~/.gemini/config/rules/frontend-design.md` (`trigger: always_on`)
- **Primary Skills:** `frontend-design`, `ui-ux-pro-max`, `ui-registries-and-inspiration`, `ui-styling`, `impeccable`, `animate`, `choreograph`, `motion-framer`, `gsap-*`, `threejs-*`
- **Default Icons & Registries:** `pulsoicon-react` + shadcn registries (`@react-bits`, `@shadcn-space`, `@aceternity`, `@magicui`, `@motion-primitives`).
