# Kishan Malkam — Developer Portfolio

This repository contains the foundation for Kishan Malkam’s developer portfolio. The homepage is a placeholder; the visual design and project case studies will be implemented in later phases. There is no custom backend, database, authentication, or environment configuration.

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

## Stack and structure

The site uses the Next.js App Router, React, strict TypeScript, Tailwind CSS, and ESLint. Routes, shared metadata, and global CSS live in [`src/app/`](src/app/). The npm lockfile pins the dependencies installed by `npm ci`.

See the [implementation roadmap](PORTFOLIO_IMPLEMENTATION_ROADMAP.md) for phase scope and acceptance criteria.
