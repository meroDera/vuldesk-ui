# vuldesk-ui

Source for [www.vuldesk.com](https://www.vuldesk.com). Vuldesk works as an
outside CTO to help owners win and keep customers. The team reviews websites,
web and mobile apps, and internal tools, including those built with AI.

The site is a static Astro 7 + Tailwind CSS 3 build, derived from the
[AstroWind](https://github.com/onwidget/astrowind) template. It retains the
build machinery, MIT license and unreviewed legal clauses (see TODOS.md item 2).

## What the site is

The homepage introduces Kushal and the team of four. A sample free review
shows two class-booking paths in one diagram. It asks
whether more new members would book if they could add a photo later.
[DESIGN.md](./DESIGN.md) covers the current design. Older plans under
`docs/designs/` are historical references.

- **Free product review.** Send a public link or short description. No login
  is needed. The team replies within one business day with any questions,
  then sends one written recommendation, the reason for it and a way to test it.
- **Fixed-price sprint.** From $1,000 USD per sprint for one improvement.
  The buyer approves the scope, price and delivery date for each sprint.
  The team builds in the buyer’s accounts, shares a preview, tests the change
  and handles rollout. The buyer receives results and steps to undo the change.
- **Optional ongoing support.** From $1,450 USD per month for continued tests,
  releases, speed improvements and cloud cost savings. The team agrees on
  priorities and availability each month and aims for same-day replies Monday–Friday.

Review links lead to `#review`, where “Email Vuldesk” opens a prefilled draft.
The address stays visible and selectable. “Copy address” initializes on
`astro:page-load` so it works after view transitions. If copying fails, the
page tries to select the address and explains how to copy it manually. Without
JavaScript, the copy button stays hidden and the email link still works.

## Routes

| Route                | What it is                                         |
| :------------------- | :------------------------------------------------- |
| `/`                  | The outside CTO homepage (`src/pages/index.astro`) |
| `/404`               | Plain-English not-found page that routes back home |
| `/terms`, `/privacy` | Legal pages (see TODOS.md item 2)                  |
| `/sitemap-index.xml` | Generated sitemap index                            |
| `/robots.txt`        | Static crawler rules from `public/robots.txt`      |

The retired `/free-recon` page and three drafted blog-post slugs redirect to
`/` via meta refresh so old links still work. See `redirects` in
`astro.config.mjs`. CHECK 6 verifies these redirects.

The blog is **disabled** (`apps.blog.isEnabled: false` in `src/config.yaml`).
The three pentest-era posts under `src/content/post/` are kept as `draft: true`
because they describe a different business than the homepage sells. Re-enable
only with posts that match the positioning.

## Project structure

```
/
├── .github/workflows/
│   ├── deploy.yml          # push to main → verify (types, lint, build, integrity) → GitHub Pages
│   └── proof-links.yml     # weekly cron: external proof links must respond
├── docs/designs/           # historical plans + assets (jargon inventory, cold-read harness)
├── scripts/
│   └── check-integrity.mjs # CHECK 1-9, runs against ./dist after build
├── src/
│   ├── assets/images/      # founder portrait + social preview (default.png)
│   ├── components/
│   │   ├── CustomStyles.astro            # shared-page tokens + fonts (see DESIGN.md)
│   │   ├── widgets/BookingExample.astro  # sample review with two booking paths
│   │   └── widgets/SiteHeader.astro      # shared-page wordmark + review action
│   ├── content/post/       # drafted blog posts (blog disabled)
│   ├── layouts/PageLayout.astro
│   ├── pages/index.astro   # homepage layout, styling, contact interaction
│   ├── config.yaml         # site metadata, blog flags, theme
│   └── navigation.js       # CONTACT_EMAIL, CONTACT_MAILTO, PRODUCT_REVIEW_CTA
├── DESIGN.md               # design system: type, color, composition, gates
├── TODOS.md                # deferred items with context
└── package.json
```

## Commands

| Command                   | Action                                                |
| :------------------------ | :---------------------------------------------------- |
| `npm install`             | Install dependencies                                  |
| `npm run dev`             | Start the dev server at `localhost:4321`              |
| `npm run build`           | Build the production site to `./dist/`                |
| `npm run check`           | Check Astro templates and TypeScript                  |
| `npm run check:seo`       | Check metadata rendering and HTML escaping            |
| `npm run check:integrity` | Run CHECK 1-9 against `./dist/` (build first)         |
| `npm test`                | `check`, `check:seo`, `build`, then `check:integrity` |
| `npm run preview`         | Preview the build locally                             |
| `npm run format`          | Format with Prettier                                  |
| `npm run lint:eslint`     | Run ESLint                                            |

Use Node 24 (`nvm use`, matching CI). The minimum supported Node version is 22.23.4.
The Astro security upgrade requires this newer runtime. The Node 18 checker override is no longer needed.
Metadata rendering is maintained locally under `vendor/astrolib/seo/` with its upstream MIT attribution.

## Integrity checks

`npm test` and CI run `scripts/check-integrity.mjs` against `./dist/` after
the build. A plain `npm run build` skips these checks.

1. **Internal links** resolve to built pages.
2. **Mailto links** carry the real contact address.
3. **Banned strings** — template residue cannot ship.
4. **Category-route regression** guard.
5. **Copy gates** — the homepage has a 450-word budget, including both
   booking paths. The jargon check covers page copy, search and social
   metadata, alt text, aria-labels and decoded mailto drafts. See
   `docs/designs/assets/jargon-inventory.md` and `JARGON_ALLOW` in the script.
6. **Blog teardown** — with the blog disabled, no blog routes, RSS feed, or
   RSS chrome may appear in `dist/`.
7. **Search and preview metadata** — the homepage must be indexable and carry
   an og:image, a meta description and valid Organization/WebSite structured data
   matching Vuldesk's public identity. Legal pages have their own descriptions.
   The not-found page is marked `noindex`.
8. **External proof links** — checks links to Vuldesk subdomains. The homepage
   currently publishes none. `EXTERNAL_LINKS` defaults to `warn` so third-party
   outages cannot block deploys. The weekly workflow uses `fail`. Set `skip`
   to disable external checks.
9. **Homepage review path** — checks section links, return links from shared
   pages, the review action, prices and billing units, and the visible address
   and copy controls. The “Free product review” email draft asks for a public
   link or short description.

## CI

- **deploy.yml** — every push to `main` runs `verify` (Astro/TypeScript checks, metadata rendering, lint, build,
  integrity check) and deploys to GitHub Pages only if it passes. PRs run
  `verify` without deploying. Each PR has its own concurrency group, so its
  checks cannot cancel publishing. Main pushes and manual deployments share
  one production group. Newer runs cancel older runs within that group.
- **proof-links.yml** — Mondays 06:00 UTC (and on manual dispatch), rebuilds
  the site and runs the integrity check with `EXTERNAL_LINKS=fail`, so a dead
  proof link gets caught between deploys and fails loud. External link checks
  have no targets until a verified proof link is added to the homepage.

## Documentation map

- [DESIGN.md](./DESIGN.md) — design system and the gates that keep it true
- [docs/designs/plain-english-one-page-site.md](./docs/designs/plain-english-one-page-site.md) — historical set-letter plan (with engineering and design review amendments)
- [docs/designs/assets/jargon-inventory.md](./docs/designs/assets/jargon-inventory.md) — the 212-term banned list behind CHECK 5
- [docs/designs/assets/cold-read-harness.md](./docs/designs/assets/cold-read-harness.md) — comprehension test protocol and historical results. Rerun for the current page.
- [TODOS.md](./TODOS.md) — deferred work on branch protection, legal review, dependencies and owner inputs. Some context refers to earlier positioning.

## License

MIT — see [LICENSE.md](./LICENSE.md). Based on the
[AstroWind](https://github.com/onwidget/astrowind) template by
[onWidget](https://onwidget.com).
