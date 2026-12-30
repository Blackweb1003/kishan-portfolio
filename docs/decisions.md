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

## Phase 4 — Project showcase

- Keep project summaries, stacks, features, statuses, and approved links in [`projects.ts`](../src/content/projects.ts). The [Smart Resume Analyzer](https://github.com/Blackweb1003/Resume-Analyzer-ATS-), [MERZADO](https://github.com/Blackweb1003/b2b-rfq-marketplace), and [OpusTracker](https://github.com/Blackweb1003/OpusTracker) stacks and features come from their public READMEs. GitHub marked all three repositories public, and their pages returned HTTP 200 without signing in. The status labels describe the local setup documented by each repository, not a verified deployment.
- DentDesk is the flagship. Its source is private; disclose only the owner-approved multi-tenant clinic scope and development status. Its stack is not disclosed. No private links or unconfirmed hosted demo URLs are published.
- Screenshots for all four projects are pending Phase 7. Until owner-approved captures are available, use the labeled CSS concept illustrations. Place approved captures under `public/projects/` and add the corresponding `image` path and descriptive alt text in [`projects.ts`](../src/content/projects.ts). The existing media slot uses `next/image` and reserves space at each breakpoint.

## Phase 5 — Technical case studies

- Keep public case-study copy and diagram steps in [`projects.ts`](../src/content/projects.ts). The App Router prerenders only the four registered slugs. HTML diagrams use labeled, ordered nodes with visible text and decorative connectors; they don’t rely on JavaScript or animation.
- The source snapshots below support the public workflows and trade-offs. Repository-reported checks are attributed to those READMEs; the upstream apps were reviewed, not run for this portfolio phase. Personal contributions, deployed usage, and performance claims remain undocumented.
  - **Smart Resume Analyzer:** [README and manual checks](https://github.com/Blackweb1003/Resume-Analyzer-ATS-/blob/4e91acad99abd93af38e6112b1800dafc35fb2bf/README.md#8-manual-testing-steps), [analysis orchestration](https://github.com/Blackweb1003/Resume-Analyzer-ATS-/blob/4e91acad99abd93af38e6112b1800dafc35fb2bf/backend/app/services/analysis_service.py), and [PDF extraction](https://github.com/Blackweb1003/Resume-Analyzer-ATS-/blob/4e91acad99abd93af38e6112b1800dafc35fb2bf/backend/app/services/pdf_service.py).
  - **MERZADO:** [README validation report](https://github.com/Blackweb1003/b2b-rfq-marketplace/blob/18111b85c6993e01689ad63f1873f4443715952e/README.md#testing-and-validation), [RFQ routes](https://github.com/Blackweb1003/b2b-rfq-marketplace/blob/18111b85c6993e01689ad63f1873f4443715952e/backend/app/routers/rfqs.py), and [quotation routes](https://github.com/Blackweb1003/b2b-rfq-marketplace/blob/18111b85c6993e01689ad63f1873f4443715952e/backend/app/routers/quotations.py).
  - **OpusTracker:** [README and local demo setup](https://github.com/Blackweb1003/OpusTracker/blob/1bc614ad1a134ab61fd66bc20dedbf50b36e17bd/README.md) and [account-scoped application and summary routes](https://github.com/Blackweb1003/OpusTracker/blob/1bc614ad1a134ab61fd66bc20dedbf50b36e17bd/backend/app/main.py).
- DentDesk shows only an intended product-scope diagram for dental clinics. No private repository, architecture, stack, credentials, or test results are disclosed. No hosted demos have been confirmed for these case studies.
- Approved screenshots remain deferred to Phase 7. To add a case-study gallery, supply `caseStudy.gallery` entries with a local `/projects/…` path, descriptive alt text, and a caption that explains what the screenshot shows. Empty galleries are not rendered.
