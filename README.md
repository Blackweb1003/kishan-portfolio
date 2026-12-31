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

### Indexing configuration

Previews use `noindex` and omit canonical URLs and sitemap entries by default. Crawlers can read the indexing directives on HTML and downloadable assets. For an approved public release, set `PORTFOLIO_SITE_URL` to the approved HTTPS origin and `PORTFOLIO_INDEXABLE=true` **at build time**. That enables canonical URLs, the branded Open Graph image, and the sitemap. Keep both settings scoped to the approved public build.

## Stack and structure

The site uses the Next.js App Router, React, strict TypeScript, Tailwind CSS, and ESLint. Routes, shared metadata, and global CSS live in [`src/app/`](src/app/). The npm lockfile pins the dependencies installed by `npm ci`.

Edit the name, bio, degree, and contact links in [`profile.ts`](src/content/profile.ts) and the categorized skills in [`skills.ts`](src/content/skills.ts).

Edit the showcase and case studies in [`projects.ts`](src/content/projects.ts). The project inventory also drives static routes and the opt-in sitemap. Set `showcase` to `"flagship"` or `"featured"` to place a project in the feature grid. Add approved screenshots to `public/projects/` with alt text and captions in `caseStudy.gallery`. The first gallery image also serves as the featured card preview by default. Use `demo.url` and `demo.access` for a verified live destination and its sign-in requirements. See the [Phase 8A decisions](docs/decisions.md#phase-8a--project-showcase-expansion) for verification and disclosure details.

Geist Sans and Geist Mono are self-hosted Latin subsets of the variable fonts from `geist@1.10.0` under the [SIL Open Font License](src/app/fonts/LICENSE.txt).

See the [implementation roadmap](PORTFOLIO_IMPLEMENTATION_ROADMAP.md) for phase scope and acceptance criteria.
