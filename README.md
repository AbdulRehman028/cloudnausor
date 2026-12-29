# CloudNausor

Standalone corporate website for CloudNausor: a complete Next.js application with its own content, visual identity, API handler and tests. It has no dependency on the original WebREdesign monorepo or either other company's application.

The homepage opens with the logo's cloud in 3D, linked to the platforms CloudNausor works with. The staffing page has a planner showing the working hours a client's city shares with India. The site covers all 22 English content URLs. See [the design system](docs/DESIGN_SYSTEM.md), [assets and licences](docs/ASSETS.md) and [current validation](docs/QA.md). There are no invented testimonials or customer metrics; sample documents are labelled "Example".

## Run locally

Use Node.js 24.x and pnpm 10.33.4. The package manager is pinned in `package.json`; pnpm 11.12.0 is a broken published release and must not be used for this project.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3002/en. If the original preview already occupies port 3002, stop that preview first or use `pnpm exec next dev --port 3102` to run this repository on a different port.

## Checks

```sh
pnpm check:boundary
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm exec playwright install chromium firefox webkit
pnpm test:e2e
```

Browser tests start this repository's production build on port 3502 and stop it afterwards. Set `QA_PORT` to use another unprivileged test port. The suite checks pages, engineering and offshore staffing routes, product filtering, contact failure handling, responsive layouts and accessibility.

## Structure

| Path              | Purpose                                                       |
| ----------------- | ------------------------------------------------------------- |
| `app/`            | Page routes, metadata, social images and contact API          |
| `src/content/`    | CloudNausor company, page, product and interface content      |
| `src/components/` | Layout, navigation, forms, product directory and landing page |
| `src/fonts/`      | Self-hosted Manrope (SIL Open Font License)                   |
| `src/styles/sky/` | Active styles: base, chrome, planner, sheets, home, pages     |
| `src/lib/`        | SEO, validation and server-side enquiry delivery              |
| `src/config/`     | Security headers                                              |
| `tests/`          | Unit, component and browser tests                             |

The single-package `pnpm-workspace.yaml` establishes this folder as its own installation boundary even while stored inside another pnpm workspace. There are no workspace dependencies. The TypeScript, Tailwind and Next.js configurations point only inside this project. You can move or clone this entire folder to any location and use the same commands.

## Deployment

For Vercel, import this repository with the **Next.js** framework preset and the repository root as the Root Directory. Keep the default install/build commands; `package.json` pins pnpm 10.33.4 and Node.js 24.x.

Use this repository root as the build root. Install with `pnpm install --frozen-lockfile`, build with `pnpm build`, and run with `pnpm start` (port 3002), or use `pnpm exec next start --port 3000` if your host requires a different port.

Copy `.env.example` to `.env.local` for local configuration. Set these variables independently on your hosting platform:

| Variable                | Purpose                                                        |
| ----------------------- | -------------------------------------------------------------- |
| `SITE_URL`              | Public canonical origin; defaults to `https://cloudnausor.com` |
| `CONTACT_WEBHOOK_URL`   | HTTPS endpoint receiving validated enquiries                   |
| `CONTACT_WEBHOOK_TOKEN` | Optional bearer token for that endpoint                        |

Set `SITE_URL` before building. Contact delivery is server-side; secret values must never use a `NEXT_PUBLIC_` prefix. Until a webhook is configured, the form reports that delivery is unavailable. The Privacy Policy and Terms of Service live in `src/content/policies.ts`; the contact form opens them in a popup. Have them reviewed, and update them when the form, cookies or providers change. Apply shared edge rate limiting when deploying multiple server instances.

## Git

This folder is an independent Git repository on the `main` branch. Existing source outside this folder is not part of its repository. A remote can be added when you choose a hosting destination:

```sh
git remote add origin <your-repository-url>
git push -u origin main
```

No remote service or production deployment is required for local development.
