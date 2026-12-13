# Contributing to ew-color-picker

**English | [中文](./CONTRIBUTING.zh-CN.md)**

Thanks for taking the time to contribute. Bug reports, feature ideas, documentation fixes, new plugins and examples are all welcome.

- Repository: https://github.com/eveningwater/ew-color-picker
- Issues: https://github.com/eveningwater/ew-color-picker/issues
- Documentation: https://eveningwater.github.io/ew-color-picker/

## Ways to contribute

| Type | Where |
| --- | --- |
| Bug report | Open an issue with a minimal reproduction |
| Feature request | Open an issue describing the use case before coding |
| Documentation | Fix or expand Markdown under `docs/` |
| New plugin | Add a package under `packages/` and document it |
| Examples | Add scenarios under `examples/` and the docs |

For large changes (new plugin, API change, breaking behaviour), please open an issue first so the design can be discussed before you invest time in the implementation.

## Before you start

| Requirement | Version |
| --- | --- |
| Node.js | `>= 20.19` (`>= 22.12` recommended; required by the `ew-solid-press` docs site) |
| pnpm | `10.x` |
| Git | Any recent version |

## Repository layout

| Path | Description |
| --- | --- |
| `packages/` | Published packages: core, utils, style, plugins and framework wrappers |
| `packages/core` | Color state, event bus, mount points and plugin registry |
| `packages/ew-color-picker` | All-in-one bundle that registers every plugin |
| `packages/style` | Stylesheets (`index.css`, `input-number.css`) |
| `test/` | Cross-package integration and SSR tests |
| `examples/` | Runnable examples used by the preview server |
| `docs/` | Documentation content and the legacy VitePress site |
| `docs/` | Documentation site (`ew-solid-press` config, content and theme) |
| `scripts/` | Build, version bump, dev server and docs build scripts |
| `.github/workflows/` | CI, docs deployment and npm publish workflows |

## Local setup

```bash
git clone https://github.com/eveningwater/ew-color-picker.git
cd ew-color-picker
pnpm install
pnpm build:all
pnpm test:run
```

Start the example preview server:

```bash
pnpm dev:preview
```

## Common commands

| Command | Description |
| --- | --- |
| `pnpm build:all` | Build every package and stylesheet |
| `pnpm build` | Recursive workspace build (packages and docs) |
| `pnpm test:run` | Run the full test suite once (used by CI) |
| `pnpm test` | Run the test suite through `scripts/test.js` |
| `pnpm test:coverage` | Run the test suite with coverage |
| `pnpm test:watch` | Run tests in watch mode |
| `pnpm test:ui` | Open the Vitest UI |
| `pnpm dev:preview` | Start the example preview server |
| `pnpm docs:dev` | Start the `ew-solid-press` docs site (port 5277) |
| `pnpm docs:dev` | Start the legacy VitePress docs site |
| `pnpm docs:build` | Build both docs sites into `gh-pages/` |
| `pnpm bump` | Bump versions across the workspace |

## Development workflow

1. Fork the repository (or create a branch if you have write access).
2. Branch from `master` using a descriptive name such as `feat/gradient-presets`, `fix/panel-placement` or `docs/plugin-guide`.
3. Make your change and keep it focused. Avoid unrelated refactors in the same pull request.
4. Add or update tests:
   - Cross-package behaviour: `test/`
   - Package-specific behaviour: `packages/<name>/test/`
5. Run the same checks as CI:

```bash
pnpm test:run
pnpm build
```

6. Commit, push and open a pull request against `master`. Both the `Test & Build` and `CodeRabbit` checks must pass; `master` only accepts merges through pull requests.

## Commit messages

Follow Conventional Commits with a short scope:

```text
feat(gradient): support repeating conic gradients
fix(core): clean up listeners after destroy
docs(guide): document panelMode presets
test(panel): cover outside-click closing
```

Recent history uses this style, for example `docs(nav): 指南 / API / 示例收成下拉`. Keep the subject under ~72 characters and use the body to explain the why when needed.

## Code review

Every pull request is reviewed automatically by CodeRabbit. Reviews are written in Chinese and follow [.coderabbit.yaml](./.coderabbit.yaml), which focuses on reuse of `@ew-color-picker/utils`, SSR safety, popover boundaries, the release workflow and bilingual docs.

- Findings of `major` severity or above block the pull request until they are resolved; it then passes automatically.
- Comment `@coderabbitai review` to re-run the review, `@coderabbitai ignore` to stop reviews for that pull request, and `@coderabbitai help` to list the available commands.
- Run `pnpm test:run` and `pnpm build:all` before pushing, plus `pnpm test:e2e` when popovers or theming change.

Maintainers should require both the `Test & Build` and `CodeRabbit` checks in branch protection and disallow direct pushes to `master`.

## Pull request checklist

- [ ] The change is limited to the issue or feature being solved
- [ ] `pnpm test:run` passes
- [ ] `pnpm build` (or `pnpm build:all`) passes
- [ ] New behaviour is covered by tests
- [ ] Documentation is updated in both English and Chinese when user-facing
- [ ] No secrets, credentials or build output are committed

## Coding guidelines

- Write TypeScript. Published packages must not add runtime dependencies unless there is a strong reason.
- Keep the core framework-agnostic. Framework wrappers should stay thin and only own the host element and instance lifecycle.
- Plugins implement the plugin contract:

```ts
export default class CustomPlugin {
  static pluginName = 'CustomPlugin'
  static applyOrder = ApplyOrder.Post

  constructor(public ewColorPicker: ewColorPicker) {}

  destroy() {
    // remove DOM and listeners
  }
}
```

- Clean up DOM nodes, timers and event listeners in `destroy()`.
- Register plugins through `ewColorPicker.use(...)` and keep `applyOrder` in mind when your plugin depends on another one.
- Both `index.css` and `input-number.css` are required when rendering examples or docs demos.
- Keep markup and keyboard behaviour accessible; the test suite includes `vitest-axe` checks.
- Do not edit generated output (`dist/`, `gh-pages/`, `docs/public/`).

## Adding a plugin

1. Create `packages/<plugin-name>/` following an existing plugin such as `packages/box/`.
2. Implement the plugin in `src/index.ts`, with types and templates in separate files when useful.
3. Add styles to `packages/style` if the plugin needs them.
4. Register the plugin in the all-in-one package `packages/ew-color-picker`.
5. Add tests under `packages/<plugin-name>/test/`.
6. Document the plugin in English (`docs/content/en/plugins/<name>.md`) and Chinese (`docs/content/zh/plugins/<name>.md`), then add it to the sidebar in `docs/ew-solid-press.config.ts`.
7. Add an example under `examples/` if the plugin has visible UI.

## Documentation

The documentation is a single `ew-solid-press` site under `docs/`:

- Content lives in `docs/content/`: English under `docs/content/en/`, Chinese under `docs/content/zh/`.
- Site configuration, navigation and theme live in `docs/ew-solid-press.config.ts`.
- The legacy VitePress site has been removed; do not reintroduce it.
- `docs/public/` is copied as-is into the build output. Do not edit files that are generated into it (for example `demo.html`).

When you add or rename a page:

1. Update the English and Chinese Markdown.
2. Add the page to the navigation/sidebar in `docs/ew-solid-press.config.ts` for both locales.
3. Verify locally:

```bash
pnpm docs:dev   # site at http://localhost:5277/
```

4. Build before opening the pull request:

```bash
pnpm docs:build
```

`llms.txt` and `llms-full.txt` are generated automatically during the docs build. Pushing documentation changes to `master` triggers the Docs workflow and deploys `gh-pages`.

## Reporting bugs

Include:

- ew-color-picker version and the packages you import
- Browser and OS
- A minimal reproduction (HTML/TS snippet or a link to the Playground)
- Expected and actual behaviour
- Console errors, if any

Please do not paste credentials, tokens or private data into issues.

## Repository automation

| Automation | Trigger | What it does |
| --- | --- | --- |
| CodeRabbit | Pull request | Automated review; findings of `major` severity block the merge |
| PR Title | Pull request | Validates the title against Conventional Commits; add the `skip-title-check` label to bypass |
| Package Size Report | Pull request | Compares gzip sizes between base and head and comments on the pull request |
| CI / E2E | Push, pull request | Required `Test & Build` and `Playwright` checks |
| Publish | GitHub Release created | Publishes to npm with provenance, deploys docs and syncs Gitee |
| Nightly | Daily at 00:00 (GMT+8) | Publishes `0.0.YYYYMMDD-<sha7>` (the short commit SHA is embedded) to the `nightly` dist-tag, and only when sources such as `packages` changed since the previous snapshot |

The repository needs the `NPM_TOKEN` secret (required) and the `GITEE_TOKEN` secret (Gitee sync; the step is skipped automatically when it is missing).

## Release process (maintainers)

1. Merge all changes to `master` through pull requests and confirm `Test & Build` and `CodeRabbit` are green.
2. Update the changelog and the blog post for the version.
3. Run `node scripts/bump-version.js X.Y.Z` to update versions across the workspace (stable releases also update the version strings in both READMEs).
4. Run `pnpm release:check` (install, unit tests, build, e2e smoke, artifacts and version consistency) before continuing.
5. Commit the version bump, changelog and new blog posts on a release branch, open a pull request against `master` (title `chore(release): X.Y.Z`), and tag after it merges.
6. Push the tag `vX.Y.Z` that matches the root `package.json` version, then publish a GitHub Release from that tag using the changelog as the body.
7. The `Publish` workflow is triggered by the Release: it verifies the tag is on `master` and matches the version, injects the tag version and commit into the package manifests, runs tests, build and the e2e gate, then publishes unpublished packages with npm provenance. Stable releases afterwards deploy the docs and sync Gitee.

### Pre-release channel

Tags with a hyphen are published to the `next` dist-tag and skip the docs deploy, so a release can be validated before it becomes `latest`:

```bash
git checkout -b release/2.0.30-beta.1
node scripts/bump-version.js 2.0.30-beta.1
pnpm release:check
git add package.json packages README.md README.zh-CN.md docs/content
git commit -m "chore(release): 2.0.30-beta.1"
git push -u origin release/2.0.30-beta.1
# after the pull request is merged
git checkout master && git pull
git tag v2.0.30-beta.1 && git push origin v2.0.30-beta.1
gh release create v2.0.30-beta.1 --prerelease --title "v2.0.30-beta.1"
```

Tick “Set as a pre-release” when publishing the Release (a hyphen in the tag is detected as well). A prerelease only mirrors its tag to Gitee; it skips the docs deploy and leaves `master` untouched.

Note that changelog and blog changes merged into `master` do trigger a docs deploy. Merge those docs changes together with the stable release if they should not go live before the beta is validated.

Install and validate it:

```bash
pnpm add @ew-color-picker/theme@next
npm view @ew-color-picker/theme dist-tags
```

When the beta looks good, bump to the stable version, push the stable tag and create another Release; that publishes to `latest` and deploys the docs:

```bash
git checkout -b release/2.0.30
node scripts/bump-version.js 2.0.30
pnpm release:check
git add package.json packages README.md README.zh-CN.md docs/content
git commit -m "chore(release): 2.0.30"
git push -u origin release/2.0.30
# after the pull request is merged
git checkout master && git pull
git tag v2.0.30 && git push origin v2.0.30
gh release create v2.0.30 --title "v2.0.30" --notes-file /tmp/release-notes.md
```

Before creating the Release, write that version's changelog to `/tmp/release-notes.md` so the notes file never lands in the repository.

Prerelease bumps do not touch `README.md` / `README.zh-CN.md`; those always advertise the latest stable version.

To try the newest code without cutting a release, use the daily snapshot published at 00:00 to the `nightly` dist-tag: `pnpm add @ew-color-picker/theme@nightly`. Days without source changes do not produce a new version.

## License

By contributing, you agree that your contributions are licensed under the [MIT License](./LICENSE).