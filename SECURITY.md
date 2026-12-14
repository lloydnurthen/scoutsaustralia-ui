# Security

Every Scout app imports this package, so a security problem here can reach every app. Thank you for telling us.

## Reporting a problem

Please don't raise a public issue for a security problem. Use **Report a vulnerability** on the repo's [Security tab](https://github.com/lloydnurthen/scoutsaustralia-ui/security) instead, so only the maintainers see it. Say what you found, how to see it happen, and which version or story it affects. Use made-up names in any example, never a real member's details.

We'll reply within a week, tell you what we'll do, and credit you in the release notes if you'd like.

## What we check

Every pull request, every merge to `main` and a weekly run check for:

- **Security bugs in the code**: GitHub CodeQL reads the TypeScript and the workflow files.
- **Packages with known problems**: `npm audit` fails on any high or critical advisory, `npm audit signatures` confirms packages came from the npm registry unchanged, and dependency review fails a pull request that adds a package with a known high or critical advisory.
- **Risky code patterns**: `npm run security` fails on HTML strings (`dangerouslySetInnerHTML`, `innerHTML`), running strings as code, inline scripts and `javascript:` addresses, and on anything secret in the files that go to npm.
- **Out-of-date packages**: Dependabot opens a pull request each Monday when a package or GitHub Action has a newer version.

The library holds no data and calls no services. The things that matter most here are that no part lets a page run someone else's script, that every part works under a strict Content Security Policy with page scripts blocked, and that nothing secret ever goes to npm. The package is published from GitHub with npm trusted publishing, so no npm token is kept anywhere.

## Apps that use the library

The library doesn't make an app secure by itself. Each app still checks sign-in and access on the server, keeps secrets out of the browser, and has its own security review. Before any Scout app holds real member data, it needs an external penetration test.
