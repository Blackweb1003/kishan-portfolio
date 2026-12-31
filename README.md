# Kishan Malkam — Developer Portfolio

This repository contains Kishan Malkam’s developer portfolio. The homepage presents his background, technical skills, education, and nine project case studies. Five case studies include captures from deployed applications. The original projects use concept illustrations where a preview is shown. Local setup requires no environment variables, database, or custom backend.

## Local setup

Use Node.js 24 LTS and npm 11. From the repository root:

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Checks and production build

```sh
npm run lint
npm run typecheck
npm run build
```

To serve the production build locally, stop the development server and run `npm start`.

### Browser regression tests

```sh
npx playwright install chromium
npm run test:e2e
```

The test runner builds a non-indexable production preview on port 3108. Set `PLAYWRIGHT_CHANNEL` to `chrome` or `msedge` to use an installed browser. The suite covers navigation, resume and email actions, native diagrams, reduced motion, preview indexing rules, responsive layout, and accessibility.

## Branches, pull requests, and CI

| Branch | Purpose |
| --- | --- |
| `main` | Production and the GitHub default branch |
| `develop` | Integration and the planned Vercel preview branch |
| `feature/*` | Individual changes based on `develop` |

1. Branch from `develop` for a change and open a pull request back into `develop`. Include the scope and verification results.
2. Review the diff and wait for the `Portfolio checks` job to pass on the pull request. Use a pull request from `develop` to `main` to release. Use a merge commit for that promotion to preserve the shared branch history.

[Portfolio CI](.github/workflows/ci.yml) runs on pull requests targeting `main` or `develop` and on pushes to either branch. On Ubuntu with Node.js 24, it installs from `package-lock.json`, runs ESLint and TypeScript checks, and builds with preview indexing settings. Playwright then runs the full regression suite against that build in its pinned Chromium version, including axe WCAG A/AA checks on the homepage and all nine case studies at 320 and 1440 CSS pixels. The job uses GitHub's read-only repository token.

Initial setup requires owner approval for publication, the branch rename, and the remote. After seeding `main` and `develop` in the approved repository, confirm `main` is the default and verify that GitHub Actions reports a successful `Portfolio checks` result. Require a pull request and that exact check from GitHub Actions for both branches, apply protection to administrators, and keep force pushes and deletion disabled. Confirm the check appears in the merge box on the first pull request. GitHub supports protected branches on public repositories on GitHub Free and requires a successful check in that repository within the previous seven days. [Protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches) · [Required status checks](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/troubleshooting-required-status-checks)

Phase 9B will handle the Vercel connection separately. Once connected and approved, `develop` is the integration preview and `main` is the production branch. Review the preview before promoting `develop` to `main`. [Vercel deployment environments](https://vercel.com/docs/deployments/environments)

### Indexing configuration

Previews use `noindex` and omit canonical URLs and sitemap entries by default. Crawlers can read the indexing directives on HTML and downloadable assets. For an approved public release, set `PORTFOLIO_SITE_URL` to the approved HTTPS origin and `PORTFOLIO_INDEXABLE=true` **at build time**. That enables canonical URLs, the branded Open Graph image, and the sitemap. Keep both settings scoped to the approved public build.

## Stack and structure

The site uses the Next.js App Router, React, strict TypeScript, Tailwind CSS, and ESLint. Routes, shared metadata, and global CSS live in [`src/app/`](src/app/). The npm lockfile pins the dependencies installed by `npm ci`.

Edit the name, bio, degree, and contact links in [`profile.ts`](src/content/profile.ts) and the categorized skills in [`skills.ts`](src/content/skills.ts).

Edit the showcase and case studies in [`projects.ts`](src/content/projects.ts). The project inventory also drives static routes and the opt-in sitemap. Set `showcase` to `"flagship"` or `"featured"` to place a project in the feature grid. Add approved screenshots to `public/projects/` with alt text and captions in `caseStudy.gallery`. The first gallery image also serves as the featured card preview by default. Use `demo.url` and `demo.access` for a verified live destination and its sign-in requirements. See the [Phase 8A decisions](docs/decisions.md#phase-8a--project-showcase-expansion) for verification and disclosure details.

Geist Sans and Geist Mono are self-hosted Latin subsets of the variable fonts from `geist@1.10.0` under the [SIL Open Font License](src/app/fonts/LICENSE.txt).

See the [implementation roadmap](PORTFOLIO_IMPLEMENTATION_ROADMAP.md) for phase scope and acceptance criteria.
