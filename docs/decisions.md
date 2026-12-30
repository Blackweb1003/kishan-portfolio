# Engineering decisions

## Phase 1 — Foundation

- The roadmap’s directory is the repository root. The official Next.js template was generated in a temporary sibling directory so the existing roadmap could be preserved.
- The homepage is a static App Router Server Component. Tailwind uses the template’s Turbopack loader. Custom fonts, theme work, and publishing metadata are deferred to their roadmap phases.
- Use ESLint 10 with the official Next.js Core Web Vitals and TypeScript rule sets directly. Some plugins in the bundled Next.js preset do not declare ESLint 10 peer support; using the rule sets directly avoids peer overrides and the deprecated ESLint 9 release.

## Phase 2 — Forest-green design system

The owner approved the dark forest-green prototype. These are the base colors defined in [`src/app/globals.css`](../src/app/globals.css):

| Role | CSS token | Value |
|---|---|---|
| Page background | `--canvas` | `#0A100D` |
| Card surface | `--surface` | `#111D16` |
| Dividers and card borders | `--line` | `#203D2A` |
| Primary actions and focus | `--accent` | `#4ADE80` |
| Primary text | `--ink` | `#E8F5EC` |
| Secondary text | `--ink-soft` | `#A7BDAE` |

- Use quiet forest tones for grid lines and concept artwork. Keep the brightest green for primary actions and visible focus. Interactive outlines use stronger contrast than decorative borders.
- Use self-hosted Geist Sans and Geist Mono. Keep the two-column editorial hero on desktop and the stacked layout on mobile. Give DentDesk the full-width project feature; supporting projects use smaller cards.
- Keep the prototype dark-only and photo-free. Project copy remains provisional, and CSS illustrations are concepts rather than product screenshots. Motion uses a short entrance and CSS transitions with reduced-motion support.

## Phase 3 — Homepage and profile

- Keep user-confirmed profile, education, and professional links in [`profile.ts`](../src/content/profile.ts), and technical skills in [`skills.ts`](../src/content/skills.ts). Omit unconfirmed location, email, phone, and resume actions.
- Keep all four navigation links visible at small widths. Native fragment links support keyboard and touch without a disclosure menu or custom navigation JavaScript.
- Keep the approved forest-green design, hero illustration, and provisional selected-work cards. Project evidence and revised cards belong to Phase 4.
