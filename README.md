# Scouts Australia shared components

One shared component package and Storybook for Scout apps: Campfire, the National Directory, the Activity Library, Formation Logo Maker, the Email Signature Generator and the apps that come after them. Every app imports this package instead of keeping its own styles, so they all look and behave the same, and a fix to one part lands in every app.

- **The [Shared component set](https://claude.ai/artifact/GMAWrjQVrjH7pvrdCBtQcW)** is the design: how every part looks, what it's called and when to use it.
- **This repo** is the working code: React and TypeScript components, shown in every state in Storybook and checked against WCAG 2.2 AA.
- **Tokens** come only from `tokens/tokens.json`, which holds the set's values.

## What's in it

| Group | Parts |
|---|---|
| Foundations | Colours for light and dark, spacing, corners, shadows, type and motion, generated from `tokens/tokens.json`. Nunito Sans as one variable font, under the SIL Open Font License (`src/fonts/OFL.txt`). Hugeicons line icons |
| Actions | Button, IconButton, TextLink, ActionMenu, LinkMenu |
| Forms | TextField, TextArea, Select, SearchField, SearchBar, Choices, Toggle, DateField, TimeField, TimeZoneField, PhoneField, NumberField, PasswordField, TagPicker, FileUpload, FileRow, ChosenImage, CopyField, Form, NotificationSettings |
| Navigation | TopBar, AppSwitcher, AccountMenu, PhoneTabs, ManageMenu, PlaceList, Tabs, SegmentedSwitch, SectionLinks, Breadcrumbs, SkipLink, Footer |
| Lists | EventList, YearGrid, ResultList, NotificationList, DetailsList, Table, Card, ImageCard, Filters, FilterPills, Toolbar, Key, ReorderList, ExpandableRow, History, Pagination, ShowMore, Tag, Pill |
| Feedback | Notice, AnnouncementBar, Toast, Dialog, Popover, Tooltip, Progress, Skeleton, EmptyState, HomeScreenCard |
| Layout | PageFrame, PageHeading, PageSection, FeatureBanner |
| People | Avatar, AvatarGroup, MemberCard, PersonChip, SectionBadge |

## Using it in an app

The package is on npm as [`@scoutsaustralia/ui`](https://www.npmjs.com/package/@scoutsaustralia/ui). It has no framework dependencies beyond React 18 or later, so it works in Next.js, Vite or any other React app.

Install it from the app's folder:

```sh
npm install @scoutsaustralia/ui
```

Then import the styles once and use the components:

```tsx
// Once, at the top of the app (in Next.js, app/layout.tsx)
import "@scoutsaustralia/ui/styles.css";

import { Notice } from "@scoutsaustralia/ui";

<Notice tone="error" title="Two things need fixing before you can submit" focusOnMount>
  <ul>
    <li><a href="#date-of-birth">Enter your date of birth as DD/MM/YYYY</a></li>
  </ul>
</Notice>
```

`styles.css` holds the fonts, every `--sa-*` token and every component's styles. If an app only wants the tokens, import `@scoutsaustralia/ui/tokens.css`. Class names all start with `sa-`, so they won't clash with an app's own.

### Getting updates

Each release has a version number like `0.3.1`, and its changes are listed on the [releases page](https://github.com/lloydnurthen/scoutsaustralia-ui/releases). To move an app to the newest release:

```sh
npm install @scoutsaustralia/ui@latest
```

While the version starts with `0.`, a change to the middle number (`0.3.0` to `0.4.0`) can need small changes in the app, so check the release notes first. A change to the last number (`0.3.0` to `0.3.1`) is a fix and is always safe to take.

## Tokens

`tokens/tokens.json` holds the [Shared component set](https://claude.ai/artifact/GMAWrjQVrjH7pvrdCBtQcW)'s colours, sizes and type. Each colour has a light value and a dark one, which is also used on navy bands. Never add a colour or size anywhere else.

When the set changes:

1. Change the same values in `tokens/tokens.json`, and its `meta` version.
2. Run `npm run tokens` to rebuild `src/tokens/tokens.css`, `fonts.css` and `tokens.ts`.
3. Run `npm run check`, then open a pull request.

The build fails if the generated files don't match `tokens.json`, and a test fails if a component has a hard-coded colour.

## Raising an issue

Found a problem, or need a part we don't have? Raise an issue on GitHub. [CONTRIBUTING.md](CONTRIBUTING.md) explains how, and which labels we use.

## Working on it

```sh
npm install
npm run storybook        # http://localhost:6006
npm run check            # tokens, types, tests, package build and security scan
npm run build-storybook  # static site in storybook-static/
npm run a11y             # WCAG 2.2 AA check of every story, in Chromium
```

Every pull request runs all of these, plus the security checks below. A merge to `main` publishes Storybook as a public static site on GitHub Pages, and publishes a new release to npm whenever the package itself has changed (see [Releasing](CONTRIBUTING.md#releasing)).

## Accessibility checks

Each component is checked three ways:

1. **Token pairs** (`tests/tokens.test.ts`): every text and background pair is at least 4.5:1, and icons and focus rings at least 3:1.
2. **Component tests** (`*.test.tsx`): behaviour and roles, with axe run on every state.
3. **The built Storybook** (`scripts/a11y-storybook.mjs`): axe runs on every story in a real browser at 360px and 1280px, including colour contrast. It also fails if the page scrolls sideways or Nunito Sans doesn't load.

The Accessibility panel in Storybook shows the same axe results while you work.

## Security checks

Every pull request, every merge to `main` and a weekly run check the code with GitHub CodeQL, fail on any high or critical advisory in our packages (`npm audit` and dependency review), and run `npm run security`, which fails on HTML strings, running strings as code, inline scripts, `javascript:` addresses and anything secret in the npm package. Dependabot opens a pull request each Monday when a package or GitHub Action has a newer version. [SECURITY.md](SECURITY.md) says how to report a security problem privately.

## Working with Claude Code

[AGENTS.md](AGENTS.md) holds the library's rules for coding agents, and [CLAUDE.md](CLAUDE.md) points Claude Code to it. Keep it up to date when a rule changes.

## Rules

- Follow the Shared component set and the Scouts Australia Brand Guidelines. No invented colours or tints.
- WCAG 2.2 AA on every component and state: 4.5:1 text, 3:1 control edges, focus rings and icons.
- Phone first, 44px touch targets.
- Australian English, plain language, sentence case everywhere. No middle dots as separators. No emoji.
- Made-up names in every example and test, never real people.
