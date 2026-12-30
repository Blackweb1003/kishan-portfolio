# Engineering decisions

## Phase 1 — Foundation

- The roadmap’s directory is the repository root. The official Next.js template was generated in a temporary sibling directory so the existing roadmap could be preserved.
- The homepage is a static App Router Server Component. Tailwind uses the template’s Turbopack loader. Custom fonts, theme work, and publishing metadata are deferred to their roadmap phases.
- Use ESLint 10 with the official Next.js Core Web Vitals and TypeScript rule sets directly. Some plugins in the bundled Next.js preset do not declare ESLint 10 peer support; using the rule sets directly avoids peer overrides and the deprecated ESLint 9 release.
