# Working on @scoutsaustralia/ui

Instructions for Claude Code and other coding agents working in this repo. People should start with the [README](README.md) and [CONTRIBUTING.md](CONTRIBUTING.md); this file says the same things as rules.

This repo is the shared component package and Storybook for every Scout app (Campfire, the National Directory, the Activity Library, Formation Logo Maker, the Email Signature Generator and the apps after them). The [Shared component set](https://claude.ai/artifact/GMAWrjQVrjH7pvrdCBtQcW) is the design. This repo is the working code. A change here lands in every app, so it must be right in every app.

## Rules for every change

1. **Tokens only.** Colours, sizes, spacing, corners, shadows and type come from `tokens/tokens.json`, through the generated `--sa-*` CSS variables. It holds the Shared component set's values, so change it only to match a change in the set, then run `npm run tokens`. Never edit the files in `src/tokens/` by hand, and never invent a colour, tint or size. If something is missing, say so in the pull request as "new to the set" and ask Lloyd, rather than making one up. Use the names for what a colour does (`--sa-surface`, `--sa-heading`, `--sa-line`). The older names (`--sa-navy`, `--sa-panel`) still work so apps don't break, but don't use them in new code.
2. **No page scripts needed.** Every part must work from its HTML alone, because some apps render on the server with a strict Content Security Policy that blocks scripts. Use links, forms (POST for anything that changes data, such as Sign out) and `details` and `summary` for anything that opens. React may only add to that, such as closing a menu with Escape. `npm run no-js` checks the app shell.
3. **Show the markup.** Each component's docs page has a Markup section with the exact HTML it renders, so a server-rendered app can copy it.
4. **WCAG 2.2 AA in every state.** 4.5:1 for text, 3:1 for control edges, focus rings and icons. Real HTML elements first, ARIA only where nothing native fits. Visible focus, never hidden. Colour never the only signal.
5. **Phone first.** Every part works at 360px with no sideways scrolling, and every target is at least 44px. A control can look smaller, such as a 36px small button, if the area you press is still 44px. Check 360px and 1280px.
6. **Our own chevron on drop-downs**, never the browser's native arrow. Icons at the end of a field sit on the shared centre line (`--sa-field-icon-centre`). The search icon sits at the start.
7. **Hugeicons free set**, 1.5px stroke, in the colour of the words beside it. Use the `Icon*` exports in `src/icons/icons.tsx`; add new icons there.
8. **Dark mode follows the system setting** (`prefers-color-scheme`, or `data-theme` on the html element). Every part must pass `npm run a11y:dark`.
9. **Words.** Australian English, plain language a 12-year-old can follow. No middle dots as separators. No emoji. Link text says where it goes.
10. **Case.** Everything is sentence case: buttons, headings, labels, tabs, menus, links, tags and messages. "Save and finish later", "Remove from team". Keep capitals for names, such as Scout Apps or Joey Scouts. Labels are short and plain: "Meeting type", not "How and where it happens".
11. **Made-up names** in every story, test, screenshot and example (Sam Okafor, Riley Chen, Priya Natarajan). Never a real person or real member data.
12. **Class names** use BEM and start with `sa-`.

## The navigation rule

Tabs and the top bar are places. The photo is you. Every app follows this, and the components enforce it where they can (see Foundations, Navigation rule, in Storybook).

- At most five phone tabs. A top-bar drop-down counts as one. With six or more places, the fifth tab is More, which opens its own page listing every place. More never goes to the profile.
- The profile photo (36px, with a 44px area to press, or initials when there's no photo) opens the account menu: name and email, My profile, Password and sign-in, Email settings, the app's own pages about the person, Appearance (Automatic, Light or Dark, kept on the device), then Sign out (a form POST). Never places, admin tools, Help or the More list.
- Every Scout App shows the app switcher (`AppSwitcher`, TopBar's `apps`), signed in or not, listing Your apps, the apps for everyone and All Scout Apps. With up to about eight apps it opens from the app's name; with more, from a button with four squares just left of the bell and photo. TopBar chooses. Other apps are never listed behind the photo.
- My profile lives only behind the photo. Never a tab, never in More, never in the footer.
- Drop-downs are one level deep and need two or more pages. Use a side menu (ManageMenu, from 900px) for an area with more than seven pages or with groups; on phones that area's landing page lists its pages.
- The computer top bar is words only, no icons, on a full-width band: navy, or white with `tone="white"`.
- Tab words are ten letters at most (Roles, not Appointments).

## Security

This package holds no data and calls no services, but every app runs its code. Keep it that way.

- Never render HTML strings: no `dangerouslySetInnerHTML`, `innerHTML` or `insertAdjacentHTML`. Never run strings as code.
- Any prop that becomes an `href` or `src` must reject `javascript:` and `data:` addresses (see `Avatar` for the pattern). Any prop that becomes a form `action` must be a path on the app's own site or https.
- No inline scripts or inline event-handler attributes in rendered markup.
- No network calls, analytics, trackers or outside fonts. Fonts are bundled.
- Ask Lloyd before adding any new package, runtime or dev. The package has no runtime dependencies beyond React, and should stay that way.
- Never commit secrets or `.env` files. Publishing uses npm trusted publishing; never add an npm token.
- `npm run security` checks the patterns above; CodeQL, `npm audit` and dependency review run in CI. See [SECURITY.md](SECURITY.md).

## Before you open a pull request

Run, and make sure every one passes:

```sh
npm run check            # tokens, types, tests, package build, security scan
npm run build-storybook
npm run a11y             # axe and 44px targets on every story, at 360px and 1280px
npm run a11y:dark
npm run no-js
```

Locally, set `CHROMIUM_PATH` if Chromium is already installed.

Every pull request:

- Fills in the template, including `Closes #<issue>`.
- Shows screenshots of what changed at phone and computer width, in light and dark mode: after `npm run build-storybook`, run `node scripts/pr-screenshots.mjs <pr number> <story id> ...`, commit the files in `docs/pr-screenshots/<pr>/`, and embed them in the Screenshots section.
- Has a story for every state (default, hover, pressed, focus, disabled, loading, empty, error, long text, phone width) with made-up names.
- Is squash merged once every check passes.

Releases happen on their own after each merge that changes the package (see Releasing in CONTRIBUTING.md). Start a pull request title with "Add" for a new part, and put "breaking" in it when apps need to change, so the right version number is picked. Don't raise `version` by hand unless asked.

## When you're not sure

Work only from facts in this repo, the Shared component set, or what Lloyd tells you. If a rule above doesn't settle it, ask Lloyd in plain language and recommend an answer, rather than guessing in code.
