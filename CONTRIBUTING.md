# Contributing

Thanks for your interest in contributing to Bootstrap Svelte. This project is maintained by Wink, Inc. Breaking changes to public APIs ship in major releases; see [CHANGELOG.md](CHANGELOG.md) and [MIGRATION.md](MIGRATION.md).

Issue [#49](https://github.com/WinkIntel/bootstrap-svelte/issues/49) records a specific security-baseline exception within 2.x: requiring Svelte `^5.55.7` can make strict peer installs fail for applications on older Svelte 5 versions until they upgrade. This narrows installation compatibility despite unchanged component APIs. It is not a general exception for dependency sweeps or future peer-floor changes; those still need an explicit compatibility decision.

## Local setup

```bash
pnpm install
pnpm dev
```

## Quality checks

Run these before opening a pull request:

```bash
pnpm lint
pnpm check-types
node --test scripts/tests/release-*.test.mjs
pnpm test:coverage
pnpm build
npm pack --dry-run
node --test scripts/tests/svelte-support.test.mjs
pnpm test:svelte-consumer
```

`pnpm test:coverage` is the CI-equivalent full client/server test run with library
coverage enforcement. `pnpm test` remains a faster full-suite check without coverage.
The floor deliberately measures shipped `src/lib/**` code only; showcase/server
route tests still run, but their source is outside this library coverage denominator.
Tests and `tests/` fixtures are excluded. The text report is visible in CI logs;
`coverage/coverage-summary.json` is an ignored local artifact for comparing baseline
and proposed measurements, not a CI upload or a committed file.

Main's required `build` check aggregates both the normal development validation and
the exact-minimum Svelte job. A failed, cancelled or skipped prerequisite makes that
check fail. No additional branch-protection check name is needed.

`pnpm test:svelte-consumer` is a POSIX repository check (macOS/Linux, or WSL on
Windows) requiring `npm` and `tar`. It refreshes `dist` through `prepack`, packs with
scripts disabled, then installs and checks a clean consumer on the exact declared
Svelte minimum. The fixtures in `scripts/sass-maps` use separate TypeScript programs
to isolate module augmentations. They compare server-rendered markup with CSS
compiled from Bootstrap 5.3.9 and check the Alert and ListGroup color variables.
Its direct tool versions come from the installed repository
toolchain; use the frozen lockfile first. Registry transitive resolution is still
part of this clean-install check. Install, type-check and build diagnostics are
streamed on failure. This tooling constraint does not restrict library consumers'
operating systems.

### Coverage changes and toolchain updates

The measured baseline at `732c1d7` is 94.20% lines and 85.73% branches, with reviewed
floors of 94% and 85%. Svelte source-map coverage is approximate: changes to Svelte,
Vite, its Svelte plugin, Vitest or the coverage provider can change attribution.
If a toolchain update fails the floor, compare the full coverage reports on the
base and proposed revisions using the same Node version, frozen lockfiles and
unchanged include/exclude rules. Record versions, totals and affected files in the
PR; distinguish newly uncovered behavior from source-map/counting drift. Add tests
for genuine gaps. A justified floor adjustment requires explicit reviewer approval
in that PR, supporting before/after measurements, and an updated baseline comment.
Do not automatically lower floors, exclude affected production files, or accept a
new baseline merely because CI fails. Retain behavioral regression tests regardless
of any approved attribution adjustment.

### Component type import names

Keep the original type import names unless a compiler diagnostic requires a local
alias. The existing `AccordionTypes`, `FormTypes` and other root-component
namespace aliases are targeted exceptions: without them, the packed consumer
reports TypeScript `TS2440` because the generated declaration imports a namespace
with the same name as its local component value and instance type. The strict consumer
check reproduces these conflicts with `skipLibCheck: false`; matching names alone
are not a reason to introduce aliases elsewhere.

### Union component declarations

The packed declarations for Button, Dropdown.Toggle, Form.CheckLabel,
Form.InputGroupText and ListGroup.Root use a private structural component type.
Their original prop unions and bindable keys are preserved. Instantiating Svelte's
`Component<Props, {}, Bindings>` directly for these large DOM prop unions makes
TypeScript eagerly expand the union's keys past its complexity limit, even though
the props themselves remain valid.

`prepack` prepares exactly those five generated signatures after `svelte-package`.
The helper derives call internals, return methods and static metadata from the
public Svelte `Component` type; it retains the props-dependent `$set` signature.
Unexpected emitted names, props, exports, bindings or instance aliases fail the
package step before any declaration is rewritten. The helper is not a root export.

When updating Svelte or declaration tooling, inspect whether this preparation is
still needed. Run `pnpm check-types` (including the helper equivalence contracts),
`node --test scripts/tests/svelte-support.test.mjs`, and the strict packed consumer.
The consumer checks all five components, accepted props/bindings, rejected props
and rejected bindings with `skipLibCheck: false`. Do not expand the preparation
map or weaken prop types merely to accept a changed emitter signature.

## Dependency updates

See [Update dependencies to latest minor versions](docs/npm/update-all-dependencies-to-latest-minor-versions.md) for the update policy, validation, and separate PR workflows for `main` (2.x) and `codex/maintenance-1.x` (1.x).

## Component guidelines

- Keep components generic and reusable for Svelte 5 applications.
- Avoid app-specific assumptions, private URLs, customer data, or internal WinkIntel workflows.
- Keep Bootstrap behavior and accessibility expectations in mind.
- Add or update tests for behavior changes.
- Update the package-local showcase in `src/routes` for new or changed public components.

## License

By intentionally submitting a contribution, you agree that your contribution is provided under the Apache License 2.0, consistent with this repository's license.
