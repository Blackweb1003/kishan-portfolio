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
- Use labeled CSS concept illustrations until owner-approved captures are available. Place approved captures under `public/projects/` and add the corresponding `image` path and descriptive alt text in [`projects.ts`](../src/content/projects.ts). The existing media slot uses `next/image` and reserves space at each breakpoint.

## Phase 5 — Technical case studies

- Keep public case-study copy and diagram steps in [`projects.ts`](../src/content/projects.ts). The App Router prerenders only the four registered slugs. HTML diagrams use labeled, ordered nodes with visible text and decorative connectors; they don’t rely on JavaScript or animation.
- The source snapshots below support the public workflows and trade-offs. Repository-reported checks are attributed to those READMEs; the upstream apps were reviewed, not run for this portfolio phase. Personal contributions, deployed usage, and performance claims remain undocumented.
  - **Smart Resume Analyzer:** [README and manual checks](https://github.com/Blackweb1003/Resume-Analyzer-ATS-/blob/4e91acad99abd93af38e6112b1800dafc35fb2bf/README.md#8-manual-testing-steps), [analysis orchestration](https://github.com/Blackweb1003/Resume-Analyzer-ATS-/blob/4e91acad99abd93af38e6112b1800dafc35fb2bf/backend/app/services/analysis_service.py), and [PDF extraction](https://github.com/Blackweb1003/Resume-Analyzer-ATS-/blob/4e91acad99abd93af38e6112b1800dafc35fb2bf/backend/app/services/pdf_service.py).
  - **MERZADO:** [README validation report](https://github.com/Blackweb1003/b2b-rfq-marketplace/blob/18111b85c6993e01689ad63f1873f4443715952e/README.md#testing-and-validation), [RFQ routes](https://github.com/Blackweb1003/b2b-rfq-marketplace/blob/18111b85c6993e01689ad63f1873f4443715952e/backend/app/routers/rfqs.py), and [quotation routes](https://github.com/Blackweb1003/b2b-rfq-marketplace/blob/18111b85c6993e01689ad63f1873f4443715952e/backend/app/routers/quotations.py).
  - **OpusTracker:** [README and local demo setup](https://github.com/Blackweb1003/OpusTracker/blob/1bc614ad1a134ab61fd66bc20dedbf50b36e17bd/README.md) and [account-scoped application and summary routes](https://github.com/Blackweb1003/OpusTracker/blob/1bc614ad1a134ab61fd66bc20dedbf50b36e17bd/backend/app/main.py).
- DentDesk shows only an intended product-scope diagram for dental clinics. No private repository, architecture, stack, credentials, or test results are disclosed. No hosted demos have been confirmed for these case studies.
- To add a case-study gallery, supply `caseStudy.gallery` entries with a local `/projects/…` path, descriptive alt text, and a caption that explains what the screenshot shows. Empty galleries are not rendered.

## Phase 6 — Motion and accessible interactions

- Use CSS and native radio groups for the hero’s frontend, backend, and database layers and the public architecture diagrams. Diagram selection highlights the outgoing connection and its destination while keeping every step readable. DentDesk’s approved product-scope figure remains static. The controls add no client components or project dependencies.
- Stagger the hero entrance and use scroll-driven animation on section headings where supported. The animation starts with readable text. Use CSS transitions for card, link, and press feedback and a 180 ms browser-native crossfade between documents. Native links preserve fragment focus and work in browsers that lack view transitions. Reduced motion uses static positions and immediate selection and focus feedback. [CSS animation ranges](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-range) · [Cross-document view transitions](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@view-transition)
- Fix the wordmark’s accessible name and use the existing KM mark for the tab icon. This resolves the label mismatch and missing favicon request found during production QA.

### Production verification

- `npm run lint`, `npm run typecheck`, `npm run build`, and `git diff --check` passed. The build prerendered the homepage and all four project routes.
- Playwright with Chrome `159.0.8154.113` verified the homepage and four case studies at 320, 375, 390, 720, 768, 1024, and 1440 CSS pixels with no horizontal overflow. All four project routes returned HTTP 200 on direct load and refresh. An invalid slug returned a noindex HTTP 404 and its recovery link focused Selected Work.
- Keyboard and mobile touch checks covered the hero layer controls, project links, public diagram steps, and focus on return to Selected Work. Chrome verified readable content and working controls with JavaScript disabled, plus reduced-motion behavior. Edge `159.0.4402.78` confirmed the home-to-project transition and return focus. Theme persistence is inapplicable to the approved dark-only site.
- Axe reported zero WCAG A/AA violations across the five desktop pages and the mobile MERZADO case study. Browser monitoring recorded zero unexpected console errors, warnings, or failed requests. The deliberate HTTP 404 produced the expected console entry.
- At 4× CPU throttling, 48 frame intervals sampled during hero layer changes had 95th percentiles of 13.7 ms on desktop and 13.9 ms in mobile emulation. Measured homepage layout shift was `0` in both runs. The full-page samples also recorded a 133 ms desktop task and a 92 ms mobile task. A separate interaction check recorded no long tasks during layer selection.

## Phase 7 — Final content, contact and resume

- Keep the confirmed email and approved PDF path in `profile.ts`. The hero opens the PDF in a new tab and announces this behavior in the link’s accessible name. Contact uses a same-origin download link for the same file. Keep the approved PDF at [public/resume/Kishan_Malkam_Portfolio_Resume.pdf](../public/resume/Kishan_Malkam_Portfolio_Resume.pdf).
- Lead with email for recruiter inquiries. The address is visible and selectable, and the `mailto:` link works without JavaScript. The copy button uses the Clipboard API and announces success or manual copy instructions through a polite status region. Keyboard focus stays on the button.
- Reviewed the corrected PDF visually and by extracting its text and link targets. It contains the confirmed email, uses the existing profile and repository links, and has no mobile number or template placeholders. The name, education, and project summaries agree with the site and the documented public project scope.
- Rechecked the public project READMEs and relevant source. Smart Resume Analyzer documents PDF extraction, hybrid matching and optional Gemini feedback. MERZADO documents local evaluation and the buyer and supplier workflows. OpusTracker uses psycopg and limits edits to application status. All four case studies remain intact, including DentDesk’s owner-approved scope.
- The GitHub profile and all three public project repositories returned HTTP 200 without authentication. LinkedIn returned HTTP 999 during the external check. The site and PDF both use the existing owner-confirmed LinkedIn URL.

### Deferred assets

- Owner-approved application screenshots are pending for DentDesk, Smart Resume Analyzer, MERZADO, and OpusTracker. Use synthetic data and provide descriptive alt text for `image` and `caseStudy.gallery` entries. The labeled concept illustrations serve as previews until those screenshots arrive.
- Approved live demo URLs are pending for all four projects. The existing optional `demo` field supports approved public demos. DentDesk requires separate approval for a public demo.

### Production verification

- `npm run lint`, `npm run typecheck`, and `npm run build` passed. The build prerendered the homepage and all four case studies.
- Chrome `159.0.8154.113` opened the approved PDF in its viewer and downloaded it with the expected filename and identical bytes. Verified keyboard activation of the `mailto:` link, the clipboard contents after keyboard and touch activation, and visible feedback in the live status region for successful and denied writes. Email and PDF links remained available with JavaScript disabled.
- The homepage and all four case studies fit at 320, 375, 390, 720, 768, 1024, and 1440 CSS pixels. All four case studies loaded directly and on refresh. Back links and unknown-route recovery focused Selected Work. Reduced motion kept the hero readable without its entrance animation.
- Axe reported zero WCAG A/AA violations on the five desktop pages and the 320 px homepage. The browser checks reported zero unexpected errors or failed requests.

## Phase 8 — SEO, performance and regression testing

- Use distinct titles, descriptions, and Open Graph text for the homepage and each case study. The original KM favicon and shared 1200 × 630 Open Graph artwork use the forest-green palette. The artwork is a branded graphic based on the portfolio’s blueprint.
- Preview HTML and downloadable assets use `X-Robots-Tag: noindex, nofollow`. HTML also carries a robots meta tag. `robots.txt` lets crawlers read those directives and omits a sitemap URL. The preview sitemap has no entries. Keep hosting access controls in place when a preview needs to be private.
- Canonical URLs, Open Graph image URLs, and a five-entry sitemap require a valid HTTPS origin in `PORTFOLIO_SITE_URL` and an explicit `PORTFOLIO_INDEXABLE=true` at build time. The sitemap follows the same case-study inventory as the static routes. The portfolio has no configured production origin.
- Keep the installed Geist typefaces and variable weight ranges. Latin subsetting reduced the two WOFF2 files from 140,960 bytes to 81,560 bytes and retained every font-supported character used by the site. Both use `font-display: swap`. The tested Geist Sans preload competed with first paint on the throttled mobile profile, so the final build loads both fonts through CSS.
- Render optional screenshots with server-side Next.js image props, responsive sizes and native lazy loading. Existing image slots reserve their dimensions. The only application Client Component is copy-email. The hero and architecture diagrams continue to use native radios and CSS.
- The lockfile adds `playwright@1.66.1` and `axe-core@4.14.1` as development dependencies. The Playwright package exposes its test runner and axe-core adds the browser checks without changing the supported Node.js versions.
- The credential-pattern scan of tracked content and all existing commits had no matches. DentDesk still exposes only its approved product scope. The PDF matches the approved Phase 7 file byte for byte, contains the confirmed email, and has no mobile number or placeholder text.
- GitHub and the three public project repositories returned HTTP 200. LinkedIn returned HTTP 999, so the existing owner-confirmed destination is retained. The live application screenshots and demo URLs listed in Phase 7 remain deferred.

### Production verification

- A clean `npm ci --strict-peer-deps --engine-strict`, lint, typecheck, and production build passed with Node.js 24.15.0 and npm 11.12.1. The clean install ran in an isolated copy of the same source and lockfile because a running local process held a native dependency open. The full npm advisory audit and the production-only audit reported zero known vulnerabilities.
- The 21 Playwright tests passed in Chrome 159.0.8154.113 and Edge 159.0.4402.78. The suite covers direct and in-site case-study navigation, 404 recovery, PDF viewing and download bytes, keyboard and touch input, email copy success and failure, reduced motion, and core flows with JavaScript disabled.
- The homepage and four case studies fit at 320, 375, 390, 720, 768, 1024, and 1440 CSS px. The suite scanned each page at 320 and 1440 px in both browsers, with no reported axe WCAG A/AA violations. The tested pages had no browser errors or failed resource requests. The production image optimizer returned a smaller WebP when requested for the branded social card.
- A separate loopback build with a reserved test origin returned five page-specific canonicals and Open Graph URLs, absolute social-image URLs, and the five sitemap entries advertised by `robots.txt`. An unknown route still returned a noindex 404 in that build.

### Production performance

The Phase 7 commit `c429265` and Phase 8 ran as local production builds on the same machine. Chrome 159.0.8154.113 used five cold navigations per route, viewport, and build, alternating build order. Desktop used 1440 × 900 without throttling. Mobile used 390 × 844, 4× CPU throttling, 150 ms latency, and 1.6 Mbps download and 0.75 Mbps upload. These are local lab measurements.

| Route and profile | Median FCP (ms) | Median LCP (ms) | Median CLS |
|---|---:|---:|---:|
| Home, desktop | 108 → 108 | 108 → 108 | 0.0025 → 0.0025 |
| Home, mobile | 872 → 872 | 872 → 872 | 0.0012 → 0.0012 |
| MERZADO, desktop | 92 → 88 | 92 → 88 | 0.0014 → 0.0014 |
| MERZADO, mobile | 780 → 772 | 780 → 772 | 0 → 0 |

- The homepage transferred 142,903 → 137,417 encoded JavaScript bytes. MERZADO transferred 142,621 → 136,735 bytes across six → five script requests. Both pages transferred 140,960 → 81,560 font bytes.
- In the mobile profile the later of the two font downloads finished at a median 1,880 → 1,496 ms on the homepage and 1,883 → 1,494 ms on MERZADO. The median count of long tasks during mobile startup fell from two to one on both routes.
- Phase 8’s median 95th-percentile frame gap during hero and diagram selections ranged from 7.1 to 13.8 ms across the four scenarios. No long tasks occurred during those selections.
- The tested pages used CSS artwork and downloaded zero project image bytes. The measurements cover a local server and simulated mobile conditions. Real-device field data, CDN behavior, approved screenshots, and live demo URLs remain outstanding.

## Phase 8A — Project showcase expansion

- Keep all nine projects in `src/content/projects.ts`. The inventory supplies static route params, case-study metadata, and opt-in sitemap entries. DentDesk retains its approved product-scope figure and full-width treatment. QueueFlow, RoomSync, and Smart Resume Analyzer occupy the other feature cards. MERZADO, OpusTracker, SnippetVault, FindIt, and PulseCheck use a compact list of case-study links.
- Reuse the existing case-study template and keyboard-operable diagrams. Technical descriptions and reported upstream checks for the five private repositories come from the owner’s supplied documentation. Portfolio verification covered public access and portfolio behavior. It did not rerun upstream tests or use signed-in workflows.
- Matched all nine artifact checksums in the supplied manifest, reviewed the selected captures, and exported only two screenshots per new project. Both SnippetVault screenshots have the disposable account label removed. Lossless WebP exports retain the 1920 × 1080 captures, omit embedded metadata, and total 772,018 bytes compared with 1,762,815 bytes for the source PNGs. The existing Next.js image pipeline serves responsive, lazy-loaded previews and galleries. The archive, private source links, and internal reports are outside the portfolio.
- The five application roots and their readiness endpoints returned HTTP 200 without authentication. Initial Render root requests took 31.5–38.3 seconds. Fresh Chrome contexts confirmed QueueFlow’s public board and FindIt’s public feed, RoomSync and SnippetVault’s sign-in screens, and PulseCheck’s account screen with fictional sample monitors. The case studies describe the access boundaries and startup delay. No recruiter demo accounts are available.
- PulseCheck’s deployed workspace generates fictional status, latency, uptime, and incidents on demand. It does not continuously monitor websites. GitHub and all three original public repositories returned HTTP 200. LinkedIn returned HTTP 999 to the automated request, so the owner-confirmed profile link was retained.
- Approved images and live demo URLs for the original four projects remain deferred. DentDesk’s technology stack and internal architecture remain private. Phase 8A uses local verification and leaves deployment for Phase 9.

### Production verification

- Lint, typecheck, and production builds passed on Node.js 24.15.0 and npm 11.12.1. The preview prerendered all nine case-study routes. It exposes an empty sitemap and sends `noindex` on HTML and public assets. A separate loopback build with a reserved test origin returned ten distinct titles and descriptions, ten page-specific canonicals and Open Graph URLs, absolute social image URLs, and ten sitemap entries advertised by `robots.txt`. Its unknown route returned a noindex HTTP 404.
- All 37 Playwright tests passed in Chrome 159.0.8154.113 and Edge 159.0.4402.78 against the local production preview. The suite verified navigation and refresh for each case study, keyboard and touch interactions, reduced motion, navigation without JavaScript, copy-email states, and PDF view and download. The approved PDF matched the file at the Phase 8 commit byte for byte.
- Checks at 320, 375, 390, 720, 768, 1024, and 1440 CSS px found no horizontal overflow on the homepage or any case study. Axe reported zero WCAG A/AA violations on the ten pages at 320 and 1440 px in both browsers. Each optimized screenshot loaded with alt text and gallery captions, and the quality checks recorded zero unexpected request failures or browser errors. Visual review covered the showcase at 390, 768, and 1440 px and the RoomSync gallery at 390 and 1440 px.

## Phase 8B — Final visual, interaction, and performance polish

- Refined the Geist display spacing, content measure, project grids, education entry, and contact panel within the approved forest-green palette. DentDesk still leads with the approved product-scope illustration. QueueFlow and RoomSync frame the approved captures, and case-study galleries link to their full-size originals. Condensed stack and status labels make the cards and compact rows easier to scan. The full project records, architecture, validation, and limitations stay in the case studies.
- Made the header sticky and kept the four in-page links visible at all widths. A homepage-only effect updates `aria-current` at most once per animation frame during scroll. CSS marks explicit fragment targets when JavaScript is disabled. Case studies mark Work as the current location. Native links preserve deep links, browser history, and focus on the destination.
- Kept the hero’s native radios and added visible layer explanations and connection highlights. Short entrances, CSS scroll reveals, screenshot hover feedback, and cross-document fades respect reduced motion. Reserved screenshot boxes and responsive `sizes` keep evidence sharp while limiting image downloads.
- Added Live Demo links to the cards and rows for the five verified apps. Each link describes its access requirements and references the shared Render notice. Added Node.js, Express.js, and Tailwind CSS to the existing skills groups. Dependencies, the resume, profile links, and indexing configuration match Phase 8A.

### Production verification

- Isolated clean installs from the lockfile passed with `npm ci --offline --strict-peer-deps --engine-strict` using a copy of the populated npm cache. Node.js 24.15.0 and npm 11.12.1 built both revisions. Lint and typecheck passed. The production build prerendered the homepage and all nine case studies.
- The full 38-test Playwright suite passed against the production preview in Chrome 159.0.8154.113 and Edge 159.0.4402.78. It covered all nine routes, refresh and return focus, native diagrams, scroll and fragment navigation, clipboard success and failure, PDF view and download, demo link descriptions, and keyboard, touch, reduced-motion, and JavaScript-disabled behavior.
- The ten pages had no horizontal overflow at 320, 375, 390, 720, 768, 1024, and 1440 CSS px. Axe reported zero WCAG A/AA violations in the automated checks at 320 and 1440 px in both browsers. Visually reviewed the homepage, DentDesk, and RoomSync on desktop and mobile, including the gallery and contact layouts. Additional breakpoint checks confirmed the blueprint plates clear the label and controls from 320 to 1440 px.
- The preview served noindex directives on HTML and public files, and the sitemap had no entries. A separate loopback build with a reserved HTTPS origin verified ten unique titles and descriptions, ten page-specific canonical and Open Graph URLs, the absolute social image, and all ten sitemap entries advertised by `robots.txt`. The unknown route returned a noindex HTTP 404.
- All five public demo roots returned HTTP 200. Fresh Chrome contexts confirmed the public QueueFlow board and FindIt feed, the RoomSync and SnippetVault sign-in screens, and the PulseCheck account screen. Four apps briefly returned HTTP 503 before responding. QueueFlow took 31.5 seconds on its first request. Warm browser landings took 0.9–1.7 seconds. The scope was public and signed-out access. GitHub returned HTTP 200 for the profile and all three public repositories. LinkedIn returned HTTP 999 to automated requests, so its owner-confirmed URL could be checked in the portfolio but its destination was not independently verified.
- Credential-pattern scans of the working content and tracked history found no matches. Tracked names exposed no environment files, key files, private archives, or databases. The approved public evidence and profile match Phase 8A. The PDF is byte-identical, with SHA-256 `d3ccf57c5c1558f09a2a83811ada41aa3adc5a758684d60dae727cafcb394f06`.

### Production performance

Phase 8A (`549ffa872ea528d0d2b418f6469f35994a048ab1`) and Phase 8B ran as loopback production builds with the same lockfile. Chrome 159.0.8154.113 collected five cold browser navigations per route, viewport, and build, alternating build order. The browser cache was disabled and both image optimizers were warmed before sampling. Desktop used 1440 × 900 at 1× DPR without throttling. The mobile profile used 390 × 844 at 2× DPR with 4× CPU throttling, 150 ms latency, and 1.6 Mbps down and 0.75 Mbps up.

| Route and profile | Median FCP (ms) | Median LCP (ms) | Median CLS |
|---|---:|---:|---:|
| Home, desktop | 140 → 164 | 140 → 164 | 0.0008 → 0.0024 |
| Home, mobile | 1,152 → 1,076 | 1,152 → 1,076 | 0 → 0.0011 |
| RoomSync, desktop | 128 → 144 | 128 → 144 | 0 → 0.0005 |
| RoomSync, mobile | 1,016 → 1,056 | 1,016 → 1,056 | 0.0358 → 0.0005 |

- Paint timing ranges overlapped in all four profiles. Median startup long tasks stayed at zero on desktop and one on mobile. These local lab samples cover two routes. Real-device field measurements and CDN performance remain unmeasured.
- The homepage transferred 137,417 → 137,685 encoded JavaScript bytes, and RoomSync transferred 136,735 → 137,382 bytes. CSS rose from 8,465 to 9,343 encoded bytes on both routes. Both continued to transfer 81,560 font bytes.
- Total compressed project images were equal at the sampled widths after scrolling. The homepage transferred 7,842 bytes on desktop and 21,200 bytes on mobile. RoomSync transferred 17,218 bytes on desktop and 20,956 bytes on mobile. On mobile, Chrome fetched both homepage previews within its native lazy-load threshold during startup, so initial image transfer increased from 8,708 to 21,200 bytes. RoomSync fetched its mobile gallery images during scrolling.

## Phase 9A — GitHub repository and CI

### Publication audit

- Phase 9A started on a clean `master` at `1c920ae36eb29471c9d9915336693ddad422c97d`, with ten reachable commits, one branch and no remotes. Reviewed the worktree, the 154 unique blobs in the original reachable history, commit metadata, historical URLs and ignore rules. Credential-pattern scans found no matches. No environment files, private keys, package-registry credentials, databases, archives or generated output were tracked. The supplied evidence archive and the Phase 8B QA working files are outside this repository.
- The approved professional profile and public contact email appear in portfolio content and history. The same email appears as both author and committer in the original ten commits. The approved resume includes public contact and profile links, location, education, grades, languages and availability. It contains no phone number and includes a Content Credentials provenance attachment. Its SHA-256 remains `d3ccf57c5c1558f09a2a83811ada41aa3adc5a758684d60dae727cafcb394f06`.
- Reviewed all ten approved screenshots and checked for embedded image metadata. The captures show demo data with no visible account credentials or personal records. Case studies for projects with private source use approved technical summaries and screenshots where available. DentDesk shows its approved product scope and development status. The history contains no private source URLs or raw project evidence archives.
- The stored GitHub credential authenticated as `Blackweb1003`. The signed-in lookup of `Blackweb1003/kishan-portfolio` returned HTTP 404 before setup. The owner explicitly approved creating the public repository, pushing the audited history and CI commit, renaming `master` to `main`, creating `develop`, and setting `origin`.

### CI and branch workflow

- `Portfolio checks` is the single proposed required GitHub Actions check. It runs for pull requests and pushes to `main` and `develop` on Ubuntu with Node.js 24, an `npm ci` lockfile install, ESLint, TypeScript, and a production build using preview indexing settings. The browser step runs the full Playwright suite against that build, including axe WCAG A/AA checks. Actions are pinned to release commits, and the workflow uses read-only repository permissions.
- `main` is for production, `develop` is for integration and preview, and `feature/*` pull requests target `develop`. GitHub supports branch protection for public repositories on GitHub Free. Verify the successful `Portfolio checks` context from GitHub Actions before requiring it and pull requests to merge into either branch. The [README](../README.md#branches-pull-requests-and-ci) documents the workflow and the future Vercel handoff.

### Local verification

- In an isolated Windows checkout, Node.js 24.15.0 and npm 11.12.1 passed `npm ci --offline --strict-peer-deps --engine-strict`, ESLint, TypeScript, and the production build. The build prerendered all nine case studies. Actionlint 1.7.12 passed for `.github/workflows/ci.yml`.
- Chromium 161.0.8219.4 passed all 38 Playwright tests using the CI build with one worker. Axe reported zero violations on the ten pages at 320 and 1440 CSS pixels. Preview noindex headers and the empty sitemap passed, and the local build-and-serve path passed a separate preview smoke test. The diff leaves application code, evidence, the approved resume, the dependency lockfile and the preview indexing configuration intact.

## Phase 9B — Vercel deployment and verification

- Before deployment, the GitHub API reported the approved portfolio repository as public, with `main` as the default branch. Both `main` and `develop` were at `a45db472689117b62e316c815a7d181b22e4572d`. Both require a pull request and the GitHub Actions `Portfolio checks` result, enforce protection for administrators, and block force pushes and deletion. GitHub Actions reported successful runs for [main](https://github.com/Blackweb1003/kishan-portfolio/actions/runs/52963838638) and [develop](https://github.com/Blackweb1003/kishan-portfolio/actions/runs/52963763575).
- The first Vercel deployment targets Production. Standard Protection leaves the production domain public. Hobby supports Vercel Authentication for All Deployments, which requires authorized sign-in for both Production and Preview. Use that setting for Phase 9B and verify it with signed-out requests. Keep application indexing disabled and canonical URLs absent in both environments. [Vercel environments](https://vercel.com/docs/deployments/environments) · [Vercel Deployment Protection](https://vercel.com/docs/deployment-protection)
- Vercel authenticated as `blackweb1003`. The Hobby scope had no project matching the portfolio repository or project name. After the owner approved a protected first deployment, created `kishan-portfolio` with Vercel Authentication for All Deployments. Verified the Next.js preset, Node.js 24, and full protection before connecting Git. Set `PORTFOLIO_INDEXABLE=false` in Production and Preview and left `PORTFOLIO_SITE_URL` unset.
- The owner installed the Vercel GitHub App for `Blackweb1003/kishan-portfolio` only. Vercel confirmed the repository connection and `main` as the production branch. `develop` uses the built-in Preview environment. The [deployment runbook](../README.md#vercel-deployment) records the automatic branch behavior, environment variables, and Hobby rollback.

### Hosted verification

- The first Git-based Production deployment and the initial `develop` Preview both reached Ready from `a45db472689117b62e316c815a7d181b22e4572d`. The `develop` deployment acquired its own branch alias while the Production alias continued to point to deployment `dpl_56TBrU36PEZFe7VfKWMLGkDhoMz8` from `main`. [Production URL](https://kishan-portfolio-lovat.vercel.app/) · [Develop preview URL](https://kishan-portfolio-git-develop-blackweb1003s-projects.vercel.app/)
- HTTPS certificate validation passed on the production and preview aliases. Plain HTTP on the primary production domain redirects to HTTPS. Signed-out requests to Production and Preview redirect to Vercel Authentication. Signed-out requests for the Production resume PDF use the same gate. Temporary project-scoped browser verification credentials were revoked after testing.
- All 38 Playwright tests passed in hosted Production using Chrome 159.0.8154.113. They covered the homepage and all nine case studies, optimized screenshot loading, the five demo actions, PDF viewing and download, contact, keyboard and touch navigation, reduced motion, and console errors. Checked seven viewport widths from 320 to 1440 CSS pixels and visually reviewed the homepage and RoomSync at desktop and mobile sizes. Axe reported zero violations in the tested WCAG A/AA checks at 320 and 1440 CSS pixels. The five signed-out HTTPS demo checks returned HTTP 200, with initial requests taking 26–42 seconds.
- Twelve hosted Preview tests passed, covering responsive layout, accessibility, images, console errors, and the PDF. Both deployments served robots meta tags and `X-Robots-Tag` with `noindex`, omitted production canonicals, and returned an empty sitemap. Local ESLint, TypeScript, non-indexable build, and all 38 local Chrome tests passed before deployment.
