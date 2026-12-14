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

Merging to `main` doesn't release anything to npm by itself. A release happens when a pull request raises `version` in `package.json`, and that pull request is merged. The [Publish to npm](.github/workflows/publish.yml) workflow then checks and builds the package, publishes it to npm with trusted publishing (no npm token is kept anywhere), and tags the release on GitHub with notes made from the pull requests merged since the last one.

To release:

1. Open a pull request that changes only `version` in `package.json` and `package-lock.json` (run `npm version patch --no-git-tag-version`, or `minor`).
2. Pick the number by what changed since the last release:
   - **Last number** (`0.3.0` to `0.3.1`): fixes only, nothing an app needs to change.
   - **Middle number** (`0.3.0` to `0.4.0`): new parts, or a change an app may need to adjust for. While we're on `0.x` this covers breaking changes too.
   - **First number** (`1.0.0`): once the apps rely on it day to day, we move to `1.0.0` and from then on only the first number means a breaking change.
3. Merge it once the checks pass. The release is on npm a few minutes later.

npm only trusts `.github/workflows/publish.yml` in this repo. If the file is renamed or the repo moves to a Scouts Australia GitHub organisation, update the trusted publisher in the package's settings on npmjs.com first, or publishing will fail.
