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

## Vercel deployment

The `kishan-portfolio` project runs on Vercel Hobby with the Next.js preset, the repository root, Node.js 24, and the checked-in `package-lock.json`. Both hosted URLs require an authorized Vercel sign-in. [Production](https://kishan-portfolio-lovat.vercel.app/) · [Develop Preview](https://kishan-portfolio-git-develop-blackweb1003s-projects.vercel.app/) · [Verification results](docs/decisions.md#phase-9b--vercel-deployment-and-verification)

1. In the owner’s Hobby scope, check for an existing project connected to `Blackweb1003/kishan-portfolio`. If there is none, create `kishan-portfolio` without connecting Git yet.
2. Set Deployment Protection to **Vercel Authentication → All Deployments** before connecting or deploying. The production and preview URLs require an authorized Vercel sign-in. Obtain explicit owner approval before any step that can trigger the first deployment, which Vercel targets at Production. [Deployment protection](https://vercel.com/docs/deployment-protection) · [Deployment environments](https://vercel.com/docs/deployments/environments)
3. Grant the Vercel GitHub App access to the approved portfolio repository only and connect it to the project. Confirm `main` is the production branch and use it for the first deployment. [Vercel GitHub integration](https://vercel.com/docs/git/vercel-for-github)
4. After the initial deployment, Git updates to `main` build Production and normally update its production alias when the build succeeds. Updates to `develop` build Preview and update its branch URL independently. Other non-production branches and pull requests can also generate previews. Review the `develop` preview and wait for GitHub’s required CI before merging a promotion pull request into `main`. [Deployment environments](https://vercel.com/docs/deployments/environments)

### Build-time environment variables

| Variable | Production and Preview during Phase 9B |
| --- | --- |
| `PORTFOLIO_INDEXABLE` | Set to `false`. |
| `PORTFOLIO_SITE_URL` | Unset. |

These defaults send `noindex` directives on HTML and downloadable assets, omit canonicals, and return an empty sitemap. Vercel Authentication gates access independently of these indexing settings. The application requires no secrets. Environment changes apply to subsequent builds. After separate public-release approval, set `PORTFOLIO_SITE_URL` to the approved HTTPS origin and `PORTFOLIO_INDEXABLE=true` together for the approved Production build to enable canonicals, the branded Open Graph image, and the sitemap. [Vercel environment variables](https://vercel.com/docs/environment-variables)

### Rollback

1. Record the affected deployment and commit. In Vercel’s project overview, choose **Instant Rollback**, select the immediately previous eligible production deployment on Hobby, and confirm. Vercel reassigns the production domain to the existing build, including that build’s original environment settings. The first production deployment has no earlier target.
2. Verify the production URL, deployed commit, access protection, indexing directives, and critical actions. Revert or fix the source through `feature/*` → `develop` → `main` pull requests and confirm CI and the preview. If there is no eligible previous deployment, ship the correction through this workflow.
3. After an Instant Rollback, Vercel stops automatically assigning production domains. Once the corrected deployment is verified, use **Manage** on the Production Deployment tile to promote it and restore automatic assignment. [Vercel Instant Rollback](https://vercel.com/docs/instant-rollback)

## Stack and structure

The site uses the Next.js App Router, React, strict TypeScript, Tailwind CSS, and ESLint. Routes, shared metadata, and global CSS live in [`src/app/`](src/app/). The npm lockfile pins the dependencies installed by `npm ci`.

Edit the name, bio, degree, and contact links in [`profile.ts`](src/content/profile.ts) and the categorized skills in [`skills.ts`](src/content/skills.ts).

Edit the showcase and case studies in [`projects.ts`](src/content/projects.ts). The project inventory also drives static routes and the opt-in sitemap. Set `showcase` to `"flagship"` or `"featured"` to place a project in the feature grid. Add approved screenshots to `public/projects/` with alt text and captions in `caseStudy.gallery`. The first gallery image also serves as the featured card preview by default. Use `demo.url` and `demo.access` for a verified live destination and its sign-in requirements. See the [Phase 8A decisions](docs/decisions.md#phase-8a--project-showcase-expansion) for verification and disclosure details.

Geist Sans and Geist Mono are self-hosted Latin subsets of the variable fonts from `geist@1.10.0` under the [SIL Open Font License](src/app/fonts/LICENSE.txt).

See the [implementation roadmap](PORTFOLIO_IMPLEMENTATION_ROADMAP.md) for phase scope and acceptance criteria.
