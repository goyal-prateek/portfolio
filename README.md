# Prateek Goyal — Portfolio

Personal portfolio for Prateek Goyal, a software engineer focused on reliable AI systems, product engineering, and developer tools.

**Live site: [prateeklab.com](https://prateeklab.com)**

The site brings together professional experience, skills, education, independent projects including [Debrix](https://debrix.io), small experiments, competitive programming profiles, and contact links.

## Built with

- React and TypeScript for components and content.
- Vite for development and production builds.
- Tailwind CSS 4 for styling.
- React Three Fiber, Drei, and Three.js for the interactive avatar and skills scenes.
- ESLint, Husky, and lint-staged for code quality.

Production pages are prerendered to static HTML. Small browser scripts handle navigation and interaction, while the 3D scenes load separately with static fallbacks.

## Local development

Use Node.js 22 and pnpm 10.12.4 to match CI.

```sh
git clone https://github.com/goyal-prateek/portfolio.git
cd portfolio
pnpm install --frozen-lockfile
pnpm dev
```

Open the local URL printed by Vite. No environment variables are required to run the site locally.

## Commands

```sh
pnpm lint     # Run ESLint
pnpm build    # Type-check, build client/server bundles, and prerender HTML
pnpm preview  # Serve the production build locally
```

The final deployable site is written to `dist/`. The temporary server bundle is removed after prerendering. A pre-commit hook runs ESLint on staged TypeScript files.

## Project layout

```text
src/site/content.ts         Portfolio text, links, experience, and project data
src/components/portfolio/   Page sections and interactive components
src/site.ts                 Production browser interactions
src/entry-server.tsx        Static HTML rendering entry point
public/                     Images, 3D models, icons, and other static assets
scripts/prerender.mjs        Production prerender step
infra/cloudfront/           CloudFront request handling
.github/workflows/          CI and production deployment
```

To update portfolio content, start with `src/site/content.ts`. The page sections live in `src/components/portfolio/`.

## Deployment

The portfolio is deployed at **[https://prateeklab.com](https://prateeklab.com)** using Amazon S3 and CloudFront. `www.prateeklab.com` redirects to the canonical apex domain.

Pull requests run lint and a production build. Changes merged to `main` deploy automatically after those checks pass. GitHub Actions uploads the verified build using AWS OIDC, applies cache headers, and waits for CloudFront invalidation to complete.

Deployment configuration lives in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). The workflow uses the repository variables `AWS_REGION`, `AWS_S3_BUCKET`, and `CLOUDFRONT_DISTRIBUTION_ID`, plus its configured deployment role.
