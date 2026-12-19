## What this changes

Closes #

## Screenshots

<!-- Every PR shows what changed, at phone (360px) and computer (1280px) width, in light and dark mode.
     node scripts/pr-screenshots.mjs <pr number> <story id> ... saves them to docs/pr-screenshots/<pr>/. -->

| Phone, light | Phone, dark | Computer |
| --- | --- | --- |
|  |  |  |

## Checks

- [ ] Only tokens from tokens.json, no new colours or tints
- [ ] Storybook story for every state, with made-up names
- [ ] `npm run check`, `npm run a11y`, `npm run a11y:dark` and `npm run no-js` pass
- [ ] Works with no page scripts (links, forms, details and summary)
- [ ] Security: `npm run security` passes, no new packages without asking, no HTML strings, `href` and `src` props reject `javascript:`
- [ ] Checked at 360px and 1280px, with 48px touch targets
- [ ] Screenshots above, phone and computer, light and dark
- [ ] Plain Australian English, sentence case, with button words in Title Case
