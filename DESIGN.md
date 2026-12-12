# Vuldesk design system

The homepage introduces Vuldesk as an outside CTO. Lead with “Win more
customers and keep them coming back.” Show how the team
spots where people give up, proposes a change and tests whether it helps.

`src/pages/index.astro` defines the page, styling and contact interaction.
`src/components/widgets/BookingExample.astro` contains the sample review.
Plans and test results under `docs/designs/` describe earlier versions.

## Voice and offer

- Speak as “we” in plain English. Introduce Kushal as founder and identify the
  team of four. Use Vuldesk Technologies Private Limited in the footer and
  legal pages.
- Keep the property example specific. The team built a tool that helped a
  real estate agency rule out 57 of 118 properties. Keep the retired clinic
  site out of public proof.
- A free product review needs only a public link or short description.
  No login is needed. The team replies within one business day with any
  questions. The written recommendation follows, with a reason and a way to
  test it. There is no promised delivery time for that recommendation.
- A fixed-price sprint starts at $1,000 USD for one improvement. The buyer
  approves the scope, price and delivery date separately for each sprint.
  Build in the buyer’s accounts, share a preview, test the change and handle
  rollout. Hand over the results and steps to undo the change.
- Optional ongoing support starts at $1,450 USD per month. It covers further
  tests, releases, speed and cloud costs. Agree on priorities and availability
  monthly. Aim for same-day replies Monday–Friday. Avoid promising fixed
  capacity or round-the-clock response.

## Homepage composition

- Keep the wordmark and “How we work” and “Free review” links visible.
  Preserve `#home-intro`, `#how-we-work` and `#review` for navigation.
- Pair Kushal’s square portrait, byline, property example and LinkedIn link
  with the introduction. Set “Your outside CTO” above the headline. Keep the
  review link beside the short explanation of what to send and what comes back.
- Label the class-booking example as a **sample free review**. Show the
  current path and the proposed test together as ordered lists. The first
  asks for a photo before booking. The second lets people book first and add
  a photo later. Compare the share of new members who book their first class
  within seven days. Keep this a question and avoid implying a measured gain.
- Use ruled rows under “How we work” with the price and billing unit next to
  each service. End with the review invitation, email draft and visible address
  on a pale green background. Keep the address and copy button together.
- The page is at most 1400px wide, with the introduction and sample limited
  to 1030px. At 1000px and below, stack the review actions and supporting
  details. At 780px, stack the sample and each service row. At 710px, stack
  the main sections and place the small portrait beside its caption.

## Homepage typography and color

Use **Source Serif 4** for the headline and section headings and **Inter** for
body text, labels, prices and controls. Both come from local Fontsource
packages. The headline scales from 41px to 69px on desktop and 30px to 56px
on small screens. Keep headings balanced and body copy left-aligned.

| Use                               | Color     |
| --------------------------------- | --------- |
| Page                              | `#f9faf6` |
| Primary text and main rules       | `#192321` |
| Supporting text                   | `#4c5753` |
| Actions, prices and proposed step | `#173dae` |
| Row dividers                      | `#c6ccc5` |
| Required photo background         | `#fae7dc` |
| Measurement question background   | `#edf1f7` |
| Review section background         | `#e4e9de` |

Keep the homepage palette local. The site uses `theme: 'light:only'`.

## Contact and accessibility

- Use `PRODUCT_REVIEW_CTA`, `CONTACT_EMAIL` and `CONTACT_MAILTO` from
  `src/navigation.js`. Review links lead to `#review`. “Email Vuldesk” opens a
  draft with the subject “Free product review” and a single prompt for the
  product link or description. Shared pages return to `/#review`.
- Initialize “Copy address” on `astro:page-load` and guard against duplicate
  listeners after Astro view transitions. If the clipboard write fails, try
  selecting the address and explain how to copy it manually. Announce feedback
  with `role="status"`. Without JavaScript, hide the button and keep the
  address selectable, the email link usable and both booking paths readable.
- Use semantic headings, labeled navigation, real links and buttons, visible
  keyboard focus and targets at least 44px high. Primary actions are at least
  48px high. Aim for at least 4.5:1 contrast for normal text.
- Keep meaningful alt text and intrinsic dimensions on the portrait. Hide
  decorative icons and arrows from assistive technology. Preserve the text
  labels and reading order of both booking paths at every width.

## Shared-page styles

The earlier set-letter system remains in `CustomStyles.astro` for legal and
not-found pages. They use Source Serif 4 display type and Source Sans 3 body
type. The not-found page uses a 720px reading measure. Legal pages use the
`max-w-4xl` container in `MarkdownLayout.astro`.

| Token      | Value     | Use                    |
| ---------- | --------- | ---------------------- |
| `--paper`  | `#faf8f4` | shared-page background |
| `--ink`    | `#211c16` | text and actions       |
| `--muted`  | `#5a544c` | supporting text        |
| `--rule`   | `#d8d2c8` | rules                  |
| `--accent` | `#b5502f` | terracotta emphasis    |
| `--focus`  | `#1a56db` | focus outlines         |

## Verification and copy changes

- Run `npm test` for Astro and TypeScript checks, metadata rendering, the
  production build and integrity checks. Run `npm run lint:eslint` separately.
  A plain build skips integrity checks. See [README.md](./README.md) for CI.
- CHECK 5 counts the whole homepage against 450 words, including both booking
  paths. Jargon exceptions live in `JARGON_ALLOW` in `scripts/check-integrity.mjs`.
  CHECK 7 covers search and preview metadata. CHECK 9 covers the review path
  and pricing.
- Check desktop and mobile layouts, keyboard navigation, email draft contents,
  copy success and failure, JavaScript disabled and return trips from shared
  pages. Review the booking lists with a screen reader. The comprehension
  protocol in `docs/designs/assets/cold-read-harness.md` needs fresh results
  for the current copy.
- When the offer changes, review the homepage, `src/config.yaml`, structured
  data, `src/navigation.js`, package description, README, this file and
  outbound message templates. Keep the social preview
  `src/assets/images/default.png`, its alt text and
  `docs/designs/assets/og-card.html` in sync.
