# Contributing

Anyone building a Scout app can raise a problem or ask for a new part here. You don't need to write code to help.

## Raising an issue

1. Go to [Issues](https://github.com/lloydnurthen/scoutsaustralia-ui/issues) and choose **New issue**.
2. Pick a template:
   - **Something looks or works wrong** for a bug in a component or story.
   - **New component or change** for a part we don't have yet, or a new state on one we do.
3. Fill it in and add screenshots if they help. Use made-up names in every example and screenshot, never a real member's details.

Before raising a new component, check [Storybook](https://lloydnurthen.github.io/scoutsaustralia-ui/) and the [Scouts Design System](https://claude.ai/code/artifact/69e32647-30cd-468d-a0ae-c53fc6a08a82) in case it already exists.

## Labels

| Label | Meaning |
|---|---|
| `component` | A new shared component, or a change to one |
| `bug` | Something looks or behaves wrong |
| `accessibility` | WCAG 2.2 AA: contrast, keyboard, screen readers, focus, touch targets |
| `phone width` | A problem or check at phone width (360px) |
| `needs brand review` | Needs a look from the brand team before it is final |
| `needs decision` | Waiting on a decision before anyone builds it |
| `foundations` | Tokens, icons, writing, packaging and other groundwork |
| `in progress` | Someone is building this now |
| `area: ...` | Which group the part belongs to: forms, app shell, feedback, lists and data, people and Scouting |

## Pull requests

Each pull request closes its issue: write `Closes #12` in the description. The template lists the checks every component must pass: tokens only, a story for every state, WCAG 2.2 AA, phone width and desktop, and plain Australian English.

Every part must also work with no page scripts: use links, forms, and details and summary, and let React only add to them. The Markup section on each docs page shows the HTML it renders. `npm run no-js` opens the app shell with scripts turned off and checks it.

Every pull request shows screenshots of what changed, at phone and computer width, in light and dark mode. Run `node scripts/pr-screenshots.mjs <pr number> <story id> ...` after `npm run build-storybook`, commit the files it saves in docs/pr-screenshots, and show them in the Screenshots section of the description.

Every pull request also runs the security checks (CodeQL, `npm audit`, dependency review and `npm run security`). Don't add a package without asking first. Dependabot's weekly update pull requests run the same checks and are merged once they pass.

If you work with Claude Code or another coding agent, it reads [AGENTS.md](AGENTS.md), which sets out these rules. When a rule changes, change it there too.

Found a security problem? Don't raise a public issue: see [SECURITY.md](SECURITY.md).

See the README for how to run Storybook and the checks.

## Releasing

Releases happen on their own, so npm never falls behind `main`. After every merge to `main`, the [Publish to npm](.github/workflows/publish.yml) workflow looks at what changed since the last release:

- **Something that goes into the package changed** (components, styles, tokens, icons, fonts or the build): it raises the version number, commits it to `main`, checks and builds the package, publishes it to npm with trusted publishing (no npm token is kept anywhere), and tags the release on GitHub with notes made from the merged pull requests.
- **Only stories, tests, docs, CI or dev tools changed:** nothing is released.

It picks the number from the titles of the pull requests merged since the last release:

- **Middle number** (`0.3.0` to `0.4.0`) when a title starts with "Add" (a new part) or mentions "breaking". While we're on `0.x`, this is also how a change an app may need to adjust for is marked, so put "breaking" in the title of such a pull request and explain what apps need to do.
- **Last number** (`0.3.0` to `0.3.1`) for everything else: fixes and changes an app doesn't need to adjust for.

To choose a number yourself (for example `1.0.0`, once the apps rely on it day to day), raise `version` in `package.json` and `package-lock.json` in a pull request (`npm version major --no-git-tag-version`). When it's merged, that exact version is published.

npm only trusts `.github/workflows/publish.yml` in this repo. If the file is renamed or the repo moves to a Scouts Australia GitHub organisation, update the trusted publisher in the package's settings on npmjs.com first, or publishing will fail.
