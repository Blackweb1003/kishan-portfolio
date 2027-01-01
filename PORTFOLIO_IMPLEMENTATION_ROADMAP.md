# Kishan Malkam — Developer Portfolio
## Implementation roadmap and engineering brief

**Status:** Phases 1–8, 8A, 8B, 9A, and 9B complete. Phase 9C is pending.\
**Owner:** Kishan Narendra Malkam  
**Working directory:** `Kishan-Portfolio/` (the folder opened in VS Code)

This document is the implementation source of truth. Place it at the root of the repository. Read it before beginning any phase, and update the phase tracker and decision log after each completed phase. Do not silently expand the scope or proceed past a blocked acceptance criterion.

## 1. Product goal

Build an original, polished personal engineering website to help Kishan get shortlisted for full-stack, backend and AI-related fresher roles. It should be memorable on first impression and credible under technical scrutiny.

The site should communicate:
- Who Kishan is, his education, location and target roles.
- What he has actually built and how it works.
- His technical competence through detailed, evidence-backed project case studies.
- Where recruiters can see his code, demos and approved resume, and contact him.

**Not a goal:** a generic AI-generated portfolio, a clone of another engineer's website, a commercial SaaS or a resume stuffed with every technology. No invented employment, customer claims, expertise levels, metrics, testimonials or fake product screenshots.

## 2. Decisions and architecture

### Confirmed direction

- Hybrid: editorial, minimalist developer profile with selective bento layouts.
- Default dark mode; light mode supported if it meets the same quality bar.
- A restrained, technical visual identity with purposeful motion.
- Original layout inspired by the simplicity of personal engineering sites, not a reproduction.
- Project content and evidence take priority over decorative UI.
- Responsive from mobile upward.

### Proposed stack

| Layer | Choice | Purpose |
|---|---|---|
| Framework | Next.js, App Router | Routing, server-rendered/static content, metadata |
| Language | TypeScript (strict) | Strong content and component types |
| Styling | Tailwind CSS + CSS custom properties | Reusable semantic design tokens |
| Animation | Motion for React + CSS transitions | Selective interactions and reveals |
| Icons | Lucide React | Consistent, accessible icons |
| Case studies | Typed local content; MDX if long-form writing benefits | Maintainable project data and rich technical articles |
| QA | ESLint, TypeScript checks; Playwright for browser flows | Regression checks |
| Version control | Git, npm lockfile | Repeatable builds |
| Deployment | Vercel, unless a different host is approved | Preview and later public deployment |

Choose mutually compatible stable package versions at implementation time, using the official docs and installed toolchain. Pin resolved dependencies through the lockfile. Do not install animation, MDX, analytics or testing packages before the phase that requires them.

**Architecture:** a content-first static-friendly application. Prefer Server Components. Client Components are for interactions such as navigation, theme selection, filtering and motion. No database, custom backend, user accounts, authentication, API keys, paid services or contact-form service in the initial scope. Use verified professional contact links. If a contact form is wanted later, explicitly agree on delivery, spam protection, privacy and credentials.

### Proposed repository structure

```text
Kishan-Portfolio/
  PORTFOLIO_IMPLEMENTATION_ROADMAP.md
  README.md
  docs/
    decisions.md
    content-checklist.md
    qa-checklist.md
  src/
    app/
      layout.tsx
      page.tsx
      globals.css
      projects/
        [slug]/
          page.tsx
      not-found.tsx
      robots.ts
      sitemap.ts
    components/
      layout/
      ui/
      sections/
      projects/
      motion/
    content/
      profile.ts
      projects.ts
      skills.ts
    lib/
  public/
    projects/
    resume/
  tests/
    e2e/
  package.json
  package-lock.json
  .gitignore
```

This is a target structure, not a requirement to create empty folders or premature abstractions. Adjust to the generated scaffold and record important changes. Avoid unnecessary libraries and duplicated content.

## 3. Design system brief

| Area | Approved Phase 2 direction |
|---|---|
| Palette | [Forest-green design tokens](docs/decisions.md#phase-2--forest-green-design-system) |
| Fonts | Geist Sans for reading; Geist Mono for labels and metadata |
| Layout | Narrow readable prose, wider project compositions, consistent spacing |
| Motion | Short easing, subtle reveal, intentional hover feedback |

The approved prototype is dark-only. Verify contrast for any future theme. Use clear typographic hierarchy and real content. Avoid decorative badges, gratuitous gradients, neon glows, fake terminal windows, arbitrary skill bars, stock portraits, generic grids repeated everywhere and animation that hides or delays critical content.

### Interaction and animation rules

- Hero: one short staggered entrance or typography reveal, not an endless intro.
- Project previews: subtle hover scale or lift without layout shift; keyboard equivalent.
- Scroll: reveal only non-critical content, progressively enhanced; never leave content invisible if JS fails.
- Architecture visualizations: highlight or reveal nodes on interaction, with a readable text alternative.
- Navigation: clear current route, keyboard access and mobile menu with sensible focus.
- Theme: avoid a flash of the wrong theme and preserve the choice between visits.
- Use transforms and opacity where they help performance. Honor `prefers-reduced-motion` and remove nonessential motion. Do not intercept normal scrolling, trap focus or overuse cursor-follow effects.

## 4. Content and evidence

Known profile foundation (verify with owner before public release):
- Name: Kishan Narendra Malkam, display name Kishan Malkam.
- Positioning: Full-Stack Developer focused on backend engineering and AI-powered applications; entry-level.
- B.E. Artificial Intelligence & Data Science, D.Y. Patil Institute of Technology, Pimpri, Pune; 2022–2026, completed.
- Location: Hyderabad, India, subject to confirmation.
- GitHub profile: https://github.com/Blackweb1003
- LinkedIn: https://www.linkedin.com/in/kishan-malkam-a3a361298
- Public email: kishanmalkam255@gmail.com. Use the approved PDF at `public/resume/Kishan_Malkam_Portfolio_Resume.pdf` and omit the mobile number.

Prioritize skills Kishan can defend: Python, FastAPI, REST APIs, SQLAlchemy, Pydantic, PostgreSQL, SQL, React, JavaScript/TypeScript, Git, HTML/CSS, Linux, Docker fundamentals, ML/NLP and testing. Confirm Node.js/MongoDB proficiency and any other additions; distinguish familiarity from hands-on capability.

### Project inventory

| Priority | Project | Evidence to gather before publication |
|---|---|---|
| Flagship | DentDesk — multi-tenant dental clinic SaaS, under development/validation | Accurate development status, approved screenshots with synthetic data, permitted repository/demo URL, documented architecture and test results |
| Featured | Smart Resume Analyzer — AI/NLP resume matching | Source/demo URL, actual sample output with dummy resume, matching methodology and limitations |
| Featured | QueueFlow — service desk and public queue board | Approved screenshots and architecture, verified deployment, staff sign-in |
| Featured | RoomSync — shared room scheduling | Approved screenshots and architecture, verified deployment, existing account required |
| Compact | MERZADO — B2B RFQ application | Exact naming, repo/demo URL, buyer/supplier workflow screenshots and API architecture |
| Compact | OpusTracker — job application tracker | Repo/demo URL, actual dashboard and authentication/data-isolation details |
| Compact | SnippetVault — personal code library | Approved screenshots and architecture, verified deployment, sign-in required |
| Compact | FindIt — lost-and-found portal | Approved screenshots and architecture, verified deployment, sign-in required for reports and claims |
| Compact | PulseCheck — monitoring simulation | Approved screenshots and architecture, verified deployment, sign-in required, fictional on-demand checks |
| Optional | Blog Management API or MindMate | Include only if useful and supported by code/evidence |

A project does not require a deployed demo to be listed. Link source or documentation where available and explicitly state when a demo is unavailable. Use the actual development status. Never claim DentDesk is commercially live or publish real patient records. Do not expose secrets, local credentials, private repository contents, genuine billing records or personal application data.

Each featured project should have:
1. Problem and target user.
2. Kishan's actual contribution, scope and status.
3. Stack and architecture.
4. Core workflows.
5. One or two technical tradeoffs or challenges Kishan can explain.
6. Validation: real test results, limitations and improvements (only if verified).
7. Actual screenshots or architecture diagrams labeled accurately.
8. Available GitHub and demo links, checked before publishing.

## 5. Visitor experience

### Home (/)

- Lightweight top navigation: name/wordmark, Work, About, Contact and optional theme control.
- Hero: concise introduction, role, focused value proposition, View Work / Contact links and approved resume link when available.
- Selected work: DentDesk as the flagship, followed by QueueFlow, RoomSync, and Smart Resume Analyzer. List the other five projects in a compact section. Use approved captures and clearly labeled concept illustrations.
- About: concise background and engineering interests.
- Technical skills: grouped by domain, not percentage ratings.
- Education: one concise degree entry.
- Contact: clear professional next step and verified GitHub/LinkedIn links. Email and resume only after confirmation.
- Minimal footer with navigation, attribution where applicable and year.

### Individual project routes (/projects/[slug])

- Clear title, project status and overview.
- Problem, architecture, workflows, technical tradeoffs and verification.
- Actual visual evidence and source/demo actions where supported.
- Consistent navigation back to work; a useful not-found route.

Do not add a blog, project search, dashboard, testimonials, counters or contact form merely to fill space. A filter is optional if enough projects make it useful.

## 6. Implementation phases

### Phase 1 — Foundation and repository setup
**Goal:** reproducible, clean baseline before visual implementation.

- Inspect the existing folder, Git status and existing roadmap. Stop if the folder is not the intended project or has unexpected files that would be overwritten.
- Check Node.js and npm versions, and use compatible stable Next.js setup with npm, App Router, TypeScript, Tailwind, ESLint and src directory. Preserve the existing roadmap.
- Use the official bootstrap workflow (if a nonempty folder conflicts with scaffolding, create in a temporary sibling and transfer only scaffold files after review). Do not force-delete, replace unrelated files or create nested projects.
- Establish strict TypeScript, appropriate ignore rules and the npm lockfile.
- Replace boilerplate with a minimal named placeholder route and base metadata; leave the design and project content for subsequent phases.
- Add sensible scripts for lint, typecheck and production build. Document local run commands, stack and project scope in README.
- Initialize Git if necessary. Do not modify global Git identity; ask if a commit requires missing identity.

**Acceptance:** install succeeds, lint/typecheck/build pass, local home route loads, no scaffold branding, only intended modifications, no credentials, and the roadmap remains intact.

**Commit:** `chore: initialize portfolio foundation`

### Phase 2 — Original visual system and prototype
**Goal:** approve the site design before full content implementation.

- Implement color tokens, two theme schemes if approved, typography, spacing, buttons, link styles, cards and focus states.
- Create original desktop/mobile visual prototype of homepage layout using clearly labeled temporary content only.
- Set header, max widths, responsive grid and spacing. Keep nav and background simple.
- Present the preview to Kishan. Ask for feedback on color, font, layout, motion intensity and any profile photo preference before finalizing.
- Test contrast, zoom and responsive layouts.

**Acceptance:** identifiable original design, no unnecessary UI, 320px-to-desktop layouts work, keyboard focus visible, and owner approves visual direction.

**Commit:** `feat: establish portfolio design system`

### Phase 3 — Core site and homepage
**Goal:** complete basic navigation and profile presentation.

- Build header/mobile navigation, hero, About, Skills, Education, footer and Contact structure.
- Centralize typed profile/skills content. Use verified statements only; leave unavailable actions out.
- Implement accessible heading hierarchy, skip link, theme behavior if approved and target navigation.
- Make real CTAs functional; no dead resume/download/contact buttons.

**Acceptance:** navigation works with keyboard and touch, no placeholder claims, clean mobile layout, readable nonanimated content, lint/typecheck/build pass.

**Commit:** `feat: build responsive portfolio homepage`

### Phase 4 — Project evidence audit and showcase
**Goal:** demonstrate real work rather than decorative cards.

- Confirm project names, repository URLs, available demos, and what may be disclosed for private projects.
- Review public repository documentation for the cards. With owner approval, use clearly labeled concept illustrations until approved application screenshots are available.
- Implement typed project metadata, image optimization and selected-work layout.
- Show descriptive repo and demo links only for confirmed targets. For unfinished/private work, disclose status without exposing private links.
- Build a distinctive flagship card for DentDesk and complementary cards for the remaining projects.

**Acceptance:** accurate titles, summaries, features, statuses, and documented stacks where available; private or unverified details are not presented as facts. Public source links must resolve without sign-in. Cards support optional optimized screenshots and show labeled concept illustrations until approved screenshots arrive. Previews must work on mobile and desktop.

**Commit:** `feat: add evidence-backed project showcase`

### Phase 5 — Project case studies and technical storytelling
**Goal:** give interviewers useful engineering depth.

- Implement slug routes and typed case study content. Add MDX only if justified by rich articles; configure and validate it before use.
- Write accurate problem statements, architecture, workflows, design decisions, verification and limitations.
- Make original architecture diagrams from actual system details, using accessible labels/text descriptions. Do not fabricate performance numbers.
- Add screenshot captions, optimized images and source/demo actions where applicable.
- Add route-level metadata and a failure-safe not-found page.

**Acceptance:** direct navigation and refresh work for every confirmed slug; invalid slugs show a useful not-found page; no unsupported claims; content remains readable without animations.

**Commit:** `feat: add technical project case studies`

### Phase 6 — Motion, accessibility and interaction polish
**Goal:** eye-catching but not gimmicky.

- Introduce Motion only where it adds value; use CSS for simple effects.
- Implement short reveal, hover/focus polish, subtle view transitions where supported, and reduced-motion behavior.
- Test theme persistence, navigation, keyboard/touch, focus, contrast, scrolling, overflow and missing assets.
- Fix interaction issues before increasing visual complexity. Avoid duplicate libraries, heavy 3D and unnecessary client bundles.

**Acceptance:** animation is smooth and non-blocking, reduced-motion works, content is usable without motion, mobile interactions are reliable, no layout shift from hover or delayed content.

**Commit:** `feat: refine motion and accessible interactions`

### Phase 7 — Final content, contact and resume
**Goal:** make the site application-ready.

- Confirm contact details and which are appropriate for public display.
- Serve the approved PDF at `public/resume/Kishan_Malkam_Portfolio_Resume.pdf` with separate view and download actions. Check its contact details and claims against the portfolio and available public evidence.
- Provide a `mailto:` link and a keyboard-accessible copy control with success and failure feedback. Preserve the supplied GitHub and LinkedIn profile links and verify the public source links.
- Review project copy and statuses against public evidence and retain all four case studies. Keep DentDesk within its approved product scope.
- Keep optional screenshots and demo links supported. The owner deferred both assets for all four projects. Future screenshots require owner approval and synthetic data, with particular care for clinic, resume, and job-application records.
- If a new contact form or analytics service is desired, obtain the owner's approval before introducing the service, consent handling or credentials.

**Acceptance:** the confirmed email opens a mail composer where configured and can be copied using an accessible control. The approved PDF opens and downloads, contains the confirmed email, and has no mobile number, placeholders, or unresolved conflicts with verified project facts. All four case studies load with existing design and motion behavior. Responsive and accessibility checks, lint, typecheck, and the production build pass. Screenshots and demo links are documented as deferred.

**Commit:** `feat: finalize recruiter-facing content`

### Phase 8 — SEO, performance and regression testing
**Goal:** production-quality build with documented evidence.

- Review page metadata and descriptive links. Provide an original favicon and Open Graph artwork. Keep previews non-indexable and require an approved HTTPS origin and explicit release opt-in for canonicals and the sitemap.
- Measure production build performance. Audit fonts, JavaScript, image loading, layout shifts, and interaction cost while preserving the approved visuals and keeping project screenshots and demo URLs deferred.
- Cover navigation, all case studies, unknown routes, the resume, email, diagrams, keyboard and touch controls, reduced motion, and usability without JavaScript in Playwright. Check headings, accessibility, console errors, missing resources, and overflow from 320 px to desktop.
- Review dependency advisories, exposed credentials, the public PDF, external links, and the limits of approved DentDesk disclosure.
- Run clean install, lint, typecheck, production build, automated tests, and local production preview checks. Document observed results and limitations.

**Acceptance:** no blocking errors; test results recorded, no major accessibility/overflow issue, no leaked secrets or unapproved PII, and production build passes.

**Commit:** `test: verify portfolio release readiness`

### Phase 8A — Project showcase expansion
**Goal:** expand the showcase and case-study inventory from four projects to nine using the owner-approved technical documentation and screenshots.

- Give DentDesk the flagship position and feature QueueFlow, RoomSync, and Smart Resume Analyzer. Present the remaining five as a concise list using the existing forest-green system.
- Add case studies for QueueFlow, RoomSync, SnippetVault, FindIt, and PulseCheck in the shared typed content model. Attribute private-source architecture and reported verification to the owner’s documentation. Describe PulseCheck as a monitoring simulation with fictional, on-demand checks.
- Publish only reviewed screenshot exports. Optimize them through the existing responsive, lazy-loaded image component. Keep evidence reports and private repository URLs out of the portfolio.
- Verify public links without signing in and allow time for Render startup. Describe sign-in boundaries and the absence of recruiter demo accounts. Keep the original four projects’ deferred assets and disclosure limits.
- Verify all nine routes, preview and opt-in indexing behavior, metadata, responsive images, accessibility, and contact and resume regressions. Keep the portfolio local for this phase.

**Acceptance:** four featured projects and five compact listings, nine case studies with valid metadata and routing, verified links and access labels for the five deployed projects, safe screenshots, and passing local build and regression checks. Record verification results and limitations before committing.

**Commit:** `feat: expand portfolio with five deployed projects`

### Phase 8B — Final visual, interaction, and performance polish
**Goal:** make the nine-project portfolio easy to scan and navigate while preserving the approved identity and project evidence.

- Refine the forest-green editorial layout at desktop, tablet, and mobile widths. Keep DentDesk as the flagship and give screenshots, project actions, and compact rows consistent treatment.
- Keep Work, About, Skills, and Contact visible in the sticky header. Track the active section, retain native fragment navigation, and keep the hero architecture and case-study controls usable without JavaScript or motion.
- Show Live Demo actions for the five verified apps with sign-in boundaries and a Render startup notice. Keep PulseCheck labeled as a simulation.
- Add the approved Node.js, Express.js, and Tailwind CSS skills. Improve the layout of About, Education, and Contact using the existing profile information and approved resume.
- Compare local production builds with the Phase 8A baseline. Verify browser regression coverage, responsive layouts, accessibility, links, credential exposure, and the preview and opt-in indexing rules. Keep release actions in Phase 9.

**Acceptance:** nine case studies, complete desktop and mobile visual review, passing production and regression checks, and a documented comparison against `549ffa8`.

**Commit:** `feat: polish portfolio experience and visual quality`

### Phase 9 — GitHub and controlled deployment
**Goal:** get a verified preview, then publish only with approval.

#### Phase 9A — GitHub repository and CI

- Audit the worktree, complete reachable history, Git metadata and approved evidence. Confirm the proposed public `Blackweb1003/kishan-portfolio` repository, name availability and authenticated access before creating it or pushing.
- Establish `main` for production, `develop` for integration and preview, and `feature/*` for individual changes. Obtain owner approval before renaming `master` or changing the remote, and explicit approval before public repository creation or any push.
- Run lockfile installation, ESLint, TypeScript, a non-indexable production build, Playwright regressions and axe accessibility checks in GitHub Actions. Document the pull request workflow, verify the live check context and confirm branch protection support before enabling the rules for `main` and `develop`.

**Acceptance:** local checks and the publication audit are recorded, and the approved public GitHub repository has the expected branches and verified required CI check. Vercel setup belongs to Phase 9B.

**Commit:** `ci: configure portfolio continuous integration`

#### Phase 9B — Vercel deployment and verification

- Look for an existing Vercel project linked to `Blackweb1003/kishan-portfolio`. Use Vercel Hobby, the Next.js preset, and the `kishan-portfolio` name if available. Scope GitHub repository access to the approved portfolio repository and preserve both branches' required checks and protection.
- Use `main` for Production and `develop` for the integration Preview. Confirm Vercel Authentication covers All Deployments before triggering the first deployment. Explain who can access it and obtain explicit owner approval to proceed. Keep indexing disabled on Production and Preview.
- Verify HTTPS, indexing directives, and signed-out access. Check the homepage and nine case studies at desktop and mobile sizes, evidence images, live demos, contact and resume actions, navigation, motion, accessibility, and browser errors. Observe a `develop` Preview and confirm the Production deployment still serves the approved `main` commit.
- Record deployed URLs, commits, and test results. Document automatic deployments, build-time environment settings, and rollback in the README. Land the documentation through the existing protected pull-request workflow.

**Acceptance:** owner-approved, protected deployment verified, with working critical actions, preview isolation, and a reproducible setup. Final public release belongs to Phase 9C.

**Commit:** `docs: document deployment and maintenance` (only if documentation changed)

### Phase 10 — Maintenance after release
**Goal:** keep work accurate and useful during the job search.

- Update resume, availability, project screenshots, links and case study evidence when real changes occur.
- Promote DentDesk from development to a public demo only after secure demo readiness and separate approval.
- Re-run checks on each change; remove stale links and content promptly.
- Record updates in docs/decisions.md. No recurring automation unless requested.

## 7. Work protocol for each coding session

1. Read this roadmap and existing code; identify the current phase and its prerequisites.
2. Inspect `git status`, current branch, previous commits and documentation before editing.
3. Report the bounded plan. Ask Kishan only for genuine blockers, unverified personal facts, visual approval or potentially destructive/public actions.
4. Implement only the agreed phase. Preserve unrelated changes. Do not add large dependencies gratuitously.
5. Run relevant checks and manually inspect the affected flows. Do not mark a phase complete if tests fail.
6. Review the actual diff; remove debug code, secrets, temporary assets and unnecessary churn.
7. Record commands, observed results and any skipped checks in the session report.
8. Update this tracker, decisions and README as needed. Make one logical commit for the completed phase; do not fabricate commit hashes or auto-push.
9. Stop and summarize; await the next phase request.

If a test/tool is unavailable, disclose it; do not silently report success. Do not touch production, make public, force-push, delete data or alter external accounts without explicit authorization.

## 8. Phase tracker

| Phase | Status | Commit / verification |
|---|---|---|
| 1 — Foundation | Complete | Clean `npm ci` (strict peer and engine checks), `npm run lint`, `npm run typecheck`, and `npm run build` passed. `npm run dev` served `/` with HTTP 200, expected metadata, and compiled Tailwind CSS. Staged diff and credential scan reviewed. |
| 2 — Design system & approval | Complete | Owner approved the revised forest-green prototype. Lint, typecheck, and production build passed. Desktop/mobile layout, keyboard focus, reduced motion, and 200% text sizing verified. Lowest measured text contrast after the palette revision: 7.08:1. |
| 3 — Homepage | Complete | Lint, typecheck, and production build passed. Chromium verified keyboard focus and anchor navigation, mobile touch targets, reduced-motion readability, and layouts from 320 to 1440 px. Both supplied profile links launched correctly; GitHub returned HTTP 200 and LinkedIn returned HTTP 999 in the verification environment. The existing project showcase was preserved for Phase 4. |
| 4 — Project showcase | Complete | Lint, typecheck, and production build passed. Chromium verified layout from 320 to 1440 px and visible keyboard focus on source links. All three public repository pages returned HTTP 200 without sign-in. DentDesk has no source or demo link. Both image layouts loaded an optimized test image; the temporary fixture was removed. Approved screenshots for all four projects are pending Phase 7. |
| 5 — Case studies | Complete | Lint, typecheck, and production build passed. All four prerendered slugs returned HTTP 200 on direct load and refresh with unique metadata. Unknown slugs returned a noindex HTTP 404 with a working recovery link. Chromium verified 320–1440 px layouts, labeled diagrams, keyboard focus on return to Selected Work, and HTTP 200 for all three public source links. The optional gallery loaded an optimized test image; the fixture was removed. DentDesk shows approved scope only. Screenshots remain pending Phase 7. |
| 6 — Motion & accessibility | Complete | Lint, typecheck, and production build passed. Chrome verified the home page and all four case studies at 320–1440 px, plus keyboard and touch flows, reduced motion, and navigation with JavaScript disabled. Edge confirmed cross-document transitions and return focus. Axe found zero WCAG A/AA violations on the five desktop pages and the tested mobile case study. The production run had zero unexpected browser errors or failed requests. See [Phase 6 verification](docs/decisions.md#phase-6--motion-and-accessible-interactions) for performance measurements. |
| 7 — Content & contact | Complete | Lint, typecheck, and production build passed. Chrome verified the approved PDF view and download, email actions, and all four case studies at 320–1440 px. Axe reported zero violations in the tested WCAG A/AA checks. Approved screenshots and live demo URLs remain deferred. See [Phase 7 decisions](docs/decisions.md#phase-7--final-content-contact-and-resume). |
| 8 — QA & optimization | Complete | Clean install, lint, typecheck, production build, and public SEO smoke checks passed. All 21 Playwright tests passed in Chrome and Edge. Axe reported zero violations in the tested checks. Paired production measurements recorded smaller font and JavaScript payloads with stable homepage paint and layout shift. See [Phase 8 verification](docs/decisions.md#phase-8--seo-performance-and-regression-testing). |
| 8A — Project showcase expansion | Complete | Lint, typecheck, and production build passed. All 37 Playwright tests passed in both Chrome and Edge across the nine case studies and homepage. Axe reported zero violations in the tested checks. Five deployments returned HTTP 200 without sign-in. The local opt-in build produced ten sitemap entries. See [Phase 8A verification](docs/decisions.md#phase-8a--project-showcase-expansion). |
| 8B — Final polish | Complete | Clean installs, lint, typecheck, production builds, and preview and opt-in SEO checks passed. Chrome and Edge each passed all 38 Playwright tests. Axe reported zero violations at 320 and 1440 px. All five public demos returned HTTP 200. Desktop and mobile visual review and paired performance measurements are recorded in the [Phase 8B decisions](docs/decisions.md#phase-8b--final-visual-interaction-and-performance-polish). |
| 9A — GitHub and CI | Complete | Hosted CI passed on `main` and `develop` at `a45db472689117b62e316c815a7d181b22e4572d`. Both protected branches require `Portfolio checks`. See the [Phase 9A decisions](docs/decisions.md#phase-9a--github-repository-and-ci) and [GitHub Actions runs](https://github.com/Blackweb1003/kishan-portfolio/actions/workflows/ci.yml). |
| 9B — Vercel deployment and verification | Complete | Protected Production and `develop` Preview verified. The 38-test hosted Chrome suite passed on Production and the 12 preview checks passed. See the [Phase 9B decisions](docs/decisions.md#phase-9b--vercel-deployment-and-verification). |
| 10 — Maintenance | Pending release | — |

### Decisions to confirm later

- Whether to add a light theme or a profile portrait beyond the approved prototype.
- Public location and job-search availability.
- Approved screenshots using synthetic data and live demo URLs for the original four projects. Owner-confirmed contributions and independently verified results for case studies where available.
- GitHub remote, public audience, domain and deployment provider.

Phase 1 does not depend on these decisions. Do not ask for all of them at once; resolve them when required.

## 9. First coding-agent task

> Read PORTFOLIO_IMPLEMENTATION_ROADMAP.md and treat it as the source of truth. Start Phase 1 only. Inspect the current workspace and existing files first; confirm the Node/npm toolchain and create a minimal compatible Next.js App Router + TypeScript + Tailwind + ESLint project in the current repository, preserving this roadmap. Use npm and keep the lockfile. Do not start UI design, add animation libraries, create services, configure deployment or push to GitHub. Add accurate local setup documentation and scripts for lint, typecheck and build. Run those checks and verify the homepage runs. Inspect the diff and ensure no secrets or unintended files are tracked. If all acceptance criteria pass, mark Phase 1 complete, record actual checks, and make the logical Phase 1 Git commit. If anything is blocked, explain it and ask me rather than pretending it passed. End with changed files, verification outcomes, commit hash (if created), worktree status and any remaining decisions. Stop before Phase 2.
