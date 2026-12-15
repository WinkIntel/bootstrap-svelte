# Changelog

All notable changes to Bootstrap Svelte will be documented in this file.

## 1.3.4 — 2026-12-15

### Fixed

- Treat inherited names such as `toString` as unknown values ([#211](https://github.com/WinkIntel/bootstrap-svelte/issues/211)). For `Toast.Container`, unknown placements add no placement utilities. Omitting `placement` still defaults to `bottom-end`. For `Dropdown.Root`, unknown directions fall back to Popper's `bottom-start` in LTR and `bottom-end` in RTL. This adds no direction class and leaves static and navbar CSS positioning unchanged.

## 1.3.3 — 2026-12-14

### Fixed

- Ignore invalid Badge positions that match inherited property names such as `toString` ([#67](https://github.com/WinkIntel/bootstrap-svelte/issues/67), item 8).
- Use black labels when `backgroundColorVariant` sets the filled progress bar to `light`, `warning`, or `info` ([#67](https://github.com/WinkIntel/bootstrap-svelte/issues/67)).
  **Compatibility** — This default assumes Bootstrap’s stock palette. The inline `--bs-progress-bar-color` overrides Sass `$progress-bar-color` and normal stylesheet rules on the outer `.progress`. Set `color` or `--bs-progress-bar-color` on the inner bar via `barProps`, or pass `style="--bs-progress-bar-color: #fff"` to `ProgressBar` for a custom dark fill.

## 1.3.2 — 2026-12-04

### Fixed

- Use each Breadcrumb item’s `isActive` prop for active styling, `aria-current`, and link rendering in both server and client output. Active items still render without a link; mark only the current page active ([#67](https://github.com/WinkIntel/bootstrap-svelte/issues/67)).

## 1.3.1 — 2026-11-30

### Fixed

- Preserve inline styles with Breadcrumb image dividers, keep existing CSS escapes and image alternative text, escape raw text dividers, and render the unquoted SVG data URLs shown in older examples ([#67](https://github.com/WinkIntel/bootstrap-svelte/issues/67)).

## 1.3.0 — 2026-11-25

### Added

- Add `Breadcrumb.Item anchorProps` to forward link attributes and handlers to its anchor. Keep the destination controlled by the top-level `href`; active items render no anchor and ignore these props ([#172](https://github.com/WinkIntel/bootstrap-svelte/issues/172)).
- Add optional `ProgressBar isIndeterminate` (default `false`) to omit value ARIA attributes and computed widths for unknown progress, including inside `ProgressStacked`, while preserving consumer styles and determinate defaults ([#173](https://github.com/WinkIntel/bootstrap-svelte/issues/173)).

### Fixed

- Restore Dropdown focus to the last interacted toggle when several toggles share a root, fall back to a remaining registered toggle on replacement or unmount, keep menu labels synchronized with dynamic toggle IDs, and preserve button-group styling while split toggles are mounted ([#174](https://github.com/WinkIntel/bootstrap-svelte/issues/174)).
- Let `Form.CheckInput` and `Form.SwitchInput` bind an undefined optional `group` without throwing or warning. Null and undefined retain standalone checked/reset behavior without collecting values; leaving array grouping preserves the last checked state. Document these boundaries and the checkbox checked-binding initialization requirement ([#175](https://github.com/WinkIntel/bootstrap-svelte/issues/175)).

## 1.2.0 — 2026-11-24

### Added

- Accept `size="xxl"` on `Modal.Dialog` ([#159](https://github.com/WinkIntel/bootstrap-svelte/issues/159)). XXL styling requires Bootstrap 5.3.9 or later in the 5.x series; earlier 5.3 versions use the default dialog width. Bootstrap and Svelte requirements are unchanged.

## 1.1.6 — 2026-11-23

### Fixed

- Backport applicable form correctness fixes: synchronize checkbox/switch group membership and native reset defaults, ColorInput/FileInput bindings, standalone ButtonCheck radio checked state and grouped-radio SSR; correct DateInput autofill metadata and nonresizable TextArea styles. Preserve object selection identity, checked ownership and reset behavior when public element references change ([#154](https://github.com/WinkIntel/bootstrap-svelte/pull/154), [#52](https://github.com/WinkIntel/bootstrap-svelte/issues/52)).
- Make packaged form enhancement types usable in plain Svelte while retaining SvelteKit compatibility. Resolve reproduced declaration conflicts and the five large-union declaration failures without changing public prop, binding or export contracts ([#154](https://github.com/WinkIntel/bootstrap-svelte/pull/154)).
- Let a stateful Pagination click replace earlier unchanged active flags while later observed application updates, selected-item cleanup and mode changes restore declarative control. Preserve existing application-managed callbacks, declarative-only rendering and stateless behavior ([#157](https://github.com/WinkIntel/bootstrap-svelte/pull/157), [#53](https://github.com/WinkIntel/bootstrap-svelte/issues/53)).

### Maintenance compatibility

- Keep the Svelte `^5.29.0` peer floor and existing 1.x APIs. SwitchInput retains native `indeterminate` support without adding the 2.x `isIndeterminate` convenience prop; Pagination adds no `isControl` prop and leaves Prev/Next handling unchanged. Offcanvas focus/title changes and other 2.x-only behavior are not included.

## 1.1.5 — 2026-11-06

### Fixed

- Remove unused ordinary navigation-link and tab-pane registries so long-lived roots no longer retain destroyed states through those registries.

- Keep library-managed tab strip selection synchronized when an in-pane `Tab.NavLink` or `Nav.Link` selects a pane ([#139](https://github.com/WinkIntel/bootstrap-svelte/issues/139)). Prefer an explicitly clicked strip link; pane controls preserve a selected matching strip link or select the first registered strip match. A valid pane without a strip match leaves the strip unselected. Pane labels use a matching strip representative. Removing the selected strip link selects a remaining match for the visible pane or clears strip selection; remounted links register last even if visually first. Initially active pane controls preserve the initial pane and strip selection. Strip selection remains stable when its link ID changes, and an empty ID no longer collides with no selection. Explicit `Nav.Link isActive` props retain control of their rendered state. Existing 1.x role and routing behavior is unchanged.

## 1.1.4 — 2026-10-28

### Compatibility / custom-theme migration

- Badge and Alert accept `colorVariant="none"` to omit library color classes. Custom themes must opt out explicitly: `<Badge class="badge-brand" colorVariant="none">` and `<Alert class="brand-alert" colorVariant="none">`. Arbitrary custom classes, including `bg-brand` / `alert-brand`, are no longer treated as known Bootstrap color overrides. Existing custom themes may otherwise acquire primary colors. Null, empty and omitted variants retain their previous fallback semantics. This behavior change applies to both release lines.

### Fixed

- Preserve overlay lifecycle callbacks and internal dismissal/cleanup when consumer DOM handlers are supplied. Keep supported Modal/Toast/Popover roles and omit dialog semantics on inline responsive Offcanvas panels ([#46](https://github.com/WinkIntel/bootstrap-svelte/issues/46)).
- Chain Alert, Collapse, Carousel.Item and Tab.Pane lifecycle callbacks with consumer transition handlers, preserving callback order and DOM receivers. Retain Tab fade-out cleanup and Navbar collapsed-callback receivers ([#126](https://github.com/WinkIntel/bootstrap-svelte/issues/126)).
- Destroy Dropdown Popper instances on hide/unmount, create one instance per reopen, support static positioning and apply reactive offsets without creating hidden instances ([#47](https://github.com/WinkIntel/bootstrap-svelte/issues/47)).
- Preserve Badge and Alert default primary colors with layout-only classes. Normalize string, array and object classes before detecting explicit color overrides ([#48](https://github.com/WinkIntel/bootstrap-svelte/issues/48)).

## 1.1.3 — 2026-10-22

Compatible bug-fix patch for [#45](https://github.com/WinkIntel/bootstrap-svelte/issues/45). Public component APIs, runtime dependencies and the Svelte peer requirement (`^5.29.0`) are unchanged. The Vite development dependency was updated to 8.1.6.

- Fixed initially shown Modal scroll locking and `modal-open` handling, including hydration, with cleanup preserved on close and unmount.
- Fixed initial `onShow`/`onShown` delivery for Modal, Offcanvas, Toast and Tooltip when Svelte skips a local intro. Native transition timing is preserved; closing or unmounting from `onShow` cancels synthetic completion, and responsive inline Offcanvas panels do not receive synthetic overlay callbacks.
- Kept lifecycle DOM identity private across all four overlays so clearing a consumer-bound `elementRef` inside `onShow` no longer suppresses `onShown`. Public ref assignment and cleanup remain intact.
- Preserved Svelte transition direction and deferred transition results through the internal lifecycle wrapper.
- Synchronized the existing 1.x Navbar-to-Offcanvas visibility update so a conditionally mounted panel does not report shown after its `onShow` callback closes it. Existing 1.x breakpoint behavior is retained.

### Testing

- Disabled SSR dependency pre-bundling in the one-shot hydration test server to prevent invalidated pre-bundles during setup; all hydration assertions and cleanup are unchanged ([#120](https://github.com/WinkIntel/bootstrap-svelte/pull/120)).
- Backported applicable overlay dismissal tests from #44 and added lifecycle, SSR/hydration, ref-cleanup, deferred-transition and Navbar cancellation regressions ([#114](https://github.com/WinkIntel/bootstrap-svelte/pull/114), [#116](https://github.com/WinkIntel/bootstrap-svelte/pull/116)). No 2.x coverage tooling or gates were added.

### Release tooling

- Corrected the protected reusable App-key contract and added the separately approved configuration-only check ([#101](https://github.com/WinkIntel/bootstrap-svelte/pull/101), [#103](https://github.com/WinkIntel/bootstrap-svelte/pull/103)).
- Updated pinned setup-node, upload-artifact and download-artifact actions ([#106](https://github.com/WinkIntel/bootstrap-svelte/pull/106)).

## 1.1.2 — 2026-10-14

- Fixed presses inside responsive Offcanvas panels (`showOnBreakpoint`) incorrectly dismissing the overlay or firing `onHidePrevented` with a static backdrop. Inside buttons remain usable; outside dismissal and trigger ownership are preserved ([#43](https://github.com/WinkIntel/bootstrap-svelte/issues/43)).

### Release tooling

- Added verified GitHub release-page creation after successful npm publication, with source-pinned changelog notes, artifact/provenance verification, and recovery without republishing npm.

## 1.1.1 — 2026-10-13

Documentation-only npm patch. Library component APIs, runtime, and the Svelte peer requirement (`^5.29.0`) are unchanged.

- Corrected the packaged README Modal quick start to reset visibility in `onHide`, allowing the example to reopen during and after dismissal ([#42](https://github.com/WinkIntel/bootstrap-svelte/issues/42)).

## 1.1.0 — 2026-09-19

Compatible maintenance update for 1.x consumers. Existing 1.x Navbar and breakpoint behavior is retained; the Svelte peer requirement remains `^5.29.0`.

- Added optional `Offcanvas.Root` `triggerElements` references for standalone consumer-controlled buttons and links ([#31](https://github.com/WinkIntel/bootstrap-svelte/issues/31)). Enabled primary presses on owning triggers no longer dismiss the panel before the consumer click or emit spurious static-backdrop `onHidePrevented` events. Ownership follows the current references without retained registrations; disabled, non-primary, and unrelated outside presses keep their existing behavior. Includes trigger lifecycle, cancellation, and overlay-stack regressions plus an interactive example. The Svelte peer range is unchanged.

- Fixed `collapseAria` cleanup and reactive reattachment deleting consumer-owned ARIA attributes and roles ([#29](https://github.com/WinkIntel/bootstrap-svelte/issues/29)). Cleanup restores previous expanded state and removes attachment-created attributes only while their current values still match the attachment's writes, preserving later consumer changes. The required `ariaControls` API and Svelte peer range are unchanged; browser-only behavior and value-based ownership are documented.

## 1.0.12

- Changed all `Offcanvas` panels with `useBackdrop={false}` to ignore outside mousedown. They can still close through Escape (when enabled), a dismiss button, the navbar toggler, or the `isShown` prop. This fixes a navbar toggler's second click reopening the panel instead of closing it ([#24](https://github.com/WinkIntel/bootstrap-svelte/issues/24)). Consumers relying on click-away without a backdrop should enable `useBackdrop={true}` or provide their own outside-click handler.
- Fixed clearing `Offcanvas`'s `showOnBreakpoint` prop leaving the previous media query active. Clearing the breakpoint now restores ordinary offcanvas visibility and backdrop behavior, and a later breakpoint uses its own query ([#24](https://github.com/WinkIntel/bootstrap-svelte/issues/24)).
- Preserve explicit visibility changes made while a breakpoint is matched, synchronize body scroll locks when switching between inline and overlay modes, and retain the parent navbar's breakpoint when a nested offcanvas clears its own breakpoint. This also locks body scroll for overlays initially mounted with `isShown={true}`, even without an intro transition; `isBodyScrollable={true}` and responsive inline panels remain exempt.
- Added regression tests for navbar toggling without a backdrop, mixed-backdrop stacking, dismissal behavior, and clearing or replacing responsive breakpoints.

## 1.0.11

- Fixed `Modal` throwing "Maximum update depth exceeded" on Svelte 5.56.5 and newer, which left the modal unable to close from its buttons ([#22](https://github.com/WinkIntel/bootstrap-svelte/issues/22)). `Modal.Title` registration no longer reads the `titleId` state it writes; titles are tracked in an ordered, per-instance registry so the dialog stays labelled by the first mounted title, falls back to the next title when that one unmounts, and follows an id change without reordering.
- Added regression tests for the README quick start flow and for multi-title labelling lifecycles.
- Updated the development Svelte version to `5.57.0`; the `svelte` peer range is unchanged (`^5.29.0`).

## 1.0.10

- Added Markdown content negotiation to the showcase on Vercel without adding runtime functions: every page is prerendered as a `.md` sibling, and static Build Output routes serve it for `Accept: text/markdown` from the same URL (q-values, `q=0`, and wildcards honored; fractional q-values compared on their first decimal digit) with `Vary: Accept` and a `Link` alternate header, answer 406 when nothing the site serves is acceptable, and redirect trailing-slash URLs to their canonical path.
- Added `/llms.txt`, `/llms-full.txt`, `/agents.md`, `/sitemap.xml` (with git-based `lastmod` dates), and `/robots.txt`, plus a real 404 page whose Markdown or HTML body links back to the documentation index.
- Added About, Contact, and Privacy pages, a site footer, canonical and Open Graph/Twitter metadata with an OG image, and JSON-LD describing the site, the package, and Wink, Inc.
- Added SvelteKit integration and Sveltestrap comparison guides, plus explicit Svelte, HTML, JavaScript, CSS, SCSS, and Bash highlighting for documentation examples.
- The home page title now leads with the product name.

## 1.0.9

- Redesigned the showcase landing page and documentation chrome with a responsive navigation shell, install action, component index, live hero demo, and updated visual system.
- Updated the syntax highlighter with a language label and icon-based copy action.
- Scoped documentation table styling to API/reference sections so live component demos retain their stock Bootstrap appearance.
- Added visible focus treatment and reduced-motion safeguards for the new showcase interactions.
- Published as a documentation-only GitHub release; the npm package remained at `1.0.8`.

## 1.0.8

- Removed the Bootstrap JavaScript bundle from the showcase so the site exercises only this package's component behavior and Popper integration.
- Rebuilt the showcase color-mode dropdown with Bootstrap Svelte components and added regression guards against Bootstrap data-API markup returning to live routes.
- Added Dropdown dismissal with Escape from toggles, items, form controls, custom content, and portaled menus, with focus restoration and layered bubble-path isolation.
- Added Tab-out dismissal that follows `autoClose` rules, preserved consumer `onkeydown` handlers, and expanded keyboard behavior documentation and regression coverage.

## 1.0.7

- Updated Svelte, SvelteKit, Vite, Vitest, ESLint, Prettier, and related development dependencies.
- Updated `bezier-easing` and derived its easing-function type from the package's factory return type for compatibility with current typings.
- Reformatted Badge and Toast type unions for the updated formatter.

## 1.0.6

- **Breaking:** Specialized Form input components now accept only their matching `type` literal; mismatched types that were previously accepted but overridden no longer type-check.
- Hardened stateful components against malformed inputs, disabled interactions, interrupted transitions, dynamic registration, and stacked-overlay races.
- Corrected Form bindings, server-rendered accessibility relationships, Bootstrap class normalization, and shared CSS/scrollbar utility behavior.
- Improved Carousel, Dropdown, Modal, Navbar, Offcanvas, Pagination, Scrollspy, and Tooltip lifecycle and interaction handling.
- Consolidated weak tests and added focused regression coverage for the production issues fixed in this release.

## 1.0.5

- Fixed dynamic Modal title ID registration so `aria-labelledby` updates when the title ID changes and stale IDs are unregistered.
- Updated the Modal keyboard listener to Svelte's current event-handler syntax.
- Added `svelte-doctor` tooling and regression coverage for dynamic Modal title IDs.

## 1.0.4

- Improved `uniqueClsx` performance by flattening and deduplicating class inputs directly while preserving clsx-compatible numeric, nested-array, object-key, and ECMAScript-whitespace behavior.
- Hardened the Vitest Web Animations mock by clearing pending animation timers after each test and pinning events to the correct jsdom realm.
- Added regression coverage for numeric class inputs, whitespace-delimited object keys, ECMAScript whitespace, and nested class structures.

## 1.0.3

- Fixed stacked overlay body scroll restoration by refcounting Modal and Offcanvas scroll locks.
- Fixed slide and crossfade Carousel transitions so outgoing items no longer retain a stale `.active` class through the transition window.
- Hardened Dropdown and Tooltip DOM lookups for special-character and digit-leading element IDs.
- Cancelled Carousel transition/resume timers during disposal to avoid post-destroy autoplay work.
- Raised the Svelte peer dependency floor to `^5.29.0` to match the package's `svelte/attachments` usage.
- Expanded regression coverage for scroll locking, Carousel transitions/timers, Accordion behavior, Modal lifecycle/focus, Dropdown IDs, Tooltip IDs, and the Web Animations test mock.

## 1.0.2

- Deployed the docs/showcase site as static SvelteKit output on Vercel.
- Preserved no-op demo link behavior for placeholder and nav demo links.
- Kept package build/publish validation passing for `@winkintel/bootstrap-svelte`.

## 1.0.1

- Corrected `BreakpointListener` documentation examples to close with `</BreakpointListener>` instead of `</BreakpointMonitor>`.
- Recognized first-time community contributor [@munHunger](https://github.com/munHunger) for the documentation fix.

## 1.0.0

- Declared the public Bootstrap Svelte package as the first stable release.
- Published from the public GitHub repository with npm trusted publishing.
- Kept the validated Svelte 5 peer dependency and runtime dependency declarations from the public baseline.

## 0.0.3

- Added GitHub Actions release workflow for npm trusted publishing.
- Added release process documentation for dry runs and npm dist-tag selection.
- Prepared the public repository for tokenless npm publishing through GitHub Actions OIDC.

## 0.0.2

- Published the first usable public npm release under `@winkintel/bootstrap-svelte`.
- Licensed the package under Apache License 2.0.
- Declared runtime dependencies required by packaged output: `@popperjs/core`, `bezier-easing`, and `clsx`.
- Widened the Svelte peer dependency to `^5.0.0` so current Svelte 5 applications can install cleanly.
- Deprecated `0.0.1` because its Svelte peer dependency was too narrow.

## 0.0.1-private-preview

- Initial private GitHub preview prepared from the approved Bootstrap Svelte package source.
- Package renamed for public npm scope preparation: `@winkintel/bootstrap-svelte`.
- License was deferred until public release readiness.
