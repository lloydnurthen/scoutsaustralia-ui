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

Each pull request closes its issue: write `Closes #12` in the description. The template lists the checks every component must pass: tokens only, a story for every state, WCAG 2.2 AA, phone width and desktop, and plain Australian English. See the README for how to run Storybook and the checks.
