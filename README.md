# Sport Joie Lille

[![PR Checks](https://github.com/Hedi-Mokhtar/sjl-front/actions/workflows/pr-check.yml/badge.svg)](https://github.com/Hedi-Mokhtar/sjl-front/actions/workflows/pr-check.yml)

The public website for Sport Joie Lille, a volleyball club in Lille, France. Players and families use it to find a team, check practice times and venues, and contact the club about trial sessions. Members can find club resources and links to external services.

[Visit the live website](https://sjl-front.vercel.app/)

## Screenshots

| Desktop home page                                                           | Mobile home page                                                          |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| ![Sport Joie Lille home page on desktop](docs/screenshots/home-desktop.png) | ![Sport Joie Lille home page on mobile](docs/screenshots/home-mobile.png) |

## What the site covers

- A directory of youth, senior, recreational and Compet'lib teams with team detail pages.
- A weekly training schedule with venue links and a downloadable poster.
- Trial and membership information, contact forms, volunteer roles, partners and club shop links.
- Links to external services such as SportEasy and Score'n'co.

## Architecture

Vue 3 and TypeScript power the client, Vue Router maps URLs to views, and Tailwind CSS and local styles handle layout. Vite builds the single-page application. Team, volunteer, partner and navigation data live in typed modules under `src/data/`. Contact submissions go from the browser to the configured form provider.

See [architecture](docs/ARCHITECTURE.md), [project structure](docs/PROJECT_STRUCTURE.md) and [development guidelines](docs/DEVELOPMENT.md).

## Local development

Use Node.js 20.19+ within the 20.x release line or Node.js 22.12+, along with pnpm 10.32.1.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open <http://localhost:5173>. To enable form delivery, copy [`.env.example`](.env.example) to `.env.local` and configure a form provider.

| Variable             | Use                                                                 |
| -------------------- | ------------------------------------------------------------------- |
| `VITE_WEB3FORMS_KEY` | Access key for the primary form submission provider                 |
| `VITE_CONTACT_EMAIL` | Optional address included in the Web3Forms payload                  |
| `VITE_FORMSPREE_URL` | Formspree endpoint used when Web3Forms is absent or reports failure |

Vite bundles these variables into the client. Use values intended for browser use.

| Command                                | Purpose                                  |
| -------------------------------------- | ---------------------------------------- |
| `pnpm exec eslint "src/**/*.{ts,vue}"` | Lint without rewriting source files      |
| `pnpm type-check`                      | Validate the Vue and TypeScript projects |
| `pnpm build`                           | Type-check and build into `dist/`        |
| `pnpm preview`                         | Serve the built app locally              |
| `pnpm exec prettier --check src/`      | Check source formatting                  |
| `pnpm format`                          | Apply source formatting                  |

There is currently no automated application test suite. For changes to the site, manually check desktop and mobile navigation, a direct team URL, the training schedule and the contact form's request categories.

## Deployment

The live site is hosted on Vercel. [`vercel.json`](vercel.json) rewrites incoming application URLs to `index.html` so Vue Router can resolve direct links. Set any contact provider configuration in the deployment environment before building.
