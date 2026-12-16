# Bootstrap Svelte

[![npm version](https://img.shields.io/npm/v/@winkintel/bootstrap-svelte.svg)](https://www.npmjs.com/package/@winkintel/bootstrap-svelte)
[![weekly downloads](https://img.shields.io/npm/dw/@winkintel/bootstrap-svelte.svg)](https://www.npmjs.com/package/@winkintel/bootstrap-svelte)
[![CI](https://github.com/WinkIntel/bootstrap-svelte/actions/workflows/ci.yml/badge.svg)](https://github.com/WinkIntel/bootstrap-svelte/actions/workflows/ci.yml)
[![license](https://img.shields.io/npm/l/@winkintel/bootstrap-svelte.svg)](https://github.com/WinkIntel/bootstrap-svelte/blob/main/LICENSE.md)
[![documentation](https://img.shields.io/badge/docs-bootstrap--svelte.vercel.app-7952b3.svg)](https://bootstrap-svelte.vercel.app/)

> Bootstrap 5 components for Svelte 5 with TypeScript support.

Bootstrap Svelte provides ready-to-use, type-safe Bootstrap components for Svelte 5 applications. It follows Bootstrap's design language and class conventions while exposing Svelte-native component APIs.

Use it when you want Bootstrap's familiar grid, utilities, and UI patterns in a Svelte app without copying Bootstrap markup by hand.

## Links

- Documentation: <https://bootstrap-svelte.vercel.app/>
- npm: [`@winkintel/bootstrap-svelte`](https://www.npmjs.com/package/@winkintel/bootstrap-svelte)
- Repository: [`WinkIntel/bootstrap-svelte`](https://github.com/WinkIntel/bootstrap-svelte)
- Upgrading from 1.x: [2.0 migration guide](https://github.com/WinkIntel/bootstrap-svelte/blob/v2.0.0/MIGRATION.md)
- Bootstrap: <https://getbootstrap.com/>
- Svelte: <https://svelte.dev/>

## Machine-readable documentation

The showcase at <https://bootstrap-svelte.vercel.app> is published for AI agents and tools as well as people:

- `/llms.txt` indexes every page with one-line summaries ([llms.txt format](https://llmstxt.org)); `/llms-full.txt` bundles every page into one Markdown file.
- Every page is available as Markdown from its own URL with `Accept: text/markdown` (quality values are honored; the response carries `Vary: Accept` and a `Link` alternate header), or by appending `.md` to the path, for example `/components/button.md`.
- `/agents.md` explains when to use the library and how to integrate it; `/sitemap.xml` and `/robots.txt` serve crawlers, and `pnpm indexnow` pushes changed URLs to Bing and the other [IndexNow](https://www.indexnow.org/) engines after a deploy.
- Paths that do not exist return a real HTTP 404 with a Markdown or HTML body that links back to the documentation index.

## Why this exists

Bootstrap is still a practical choice for many product, enterprise, and internal applications: it is familiar, well documented, stable, and easy for mixed frontend/backend teams to work with.

This package is for teams that specifically want Bootstrap in a Svelte 5 app, but would rather use maintained Svelte components than hand-roll Bootstrap's required markup and interactive behavior for every project.

It is not trying to replace Tailwind, shadcn-style workflows, or fully custom design systems.

## Features

- **Svelte 5 compatible** — built for current Svelte syntax and reactivity.
- **TypeScript support** — component props and public utilities are typed.
- **Bootstrap-oriented APIs** — keeps components close to Bootstrap's naming and mental model.
- **Modular exports** — import only the components/utilities you need.
- **Responsive by default** — designed to work with Bootstrap's responsive CSS.
- **SvelteKit-friendly project structure** — the package-local showcase/docs app lives in `src/routes`.
- **No bundled Bootstrap CSS** — consumers control their own Bootstrap CSS/SCSS pipeline.

## Requirements

- Svelte ≥ 5.55.7 and < 6
- Bootstrap ≥ 5.3 and < 6 CSS supplied by the consuming application
- A modern Svelte/Vite/SvelteKit-style build pipeline

## Installation

```bash
pnpm add @winkintel/bootstrap-svelte bootstrap@^5.3

# or
npm install @winkintel/bootstrap-svelte bootstrap@^5.3

# or
yarn add @winkintel/bootstrap-svelte bootstrap@^5.3
```

### Peer dependency

This package requires Svelte `^5.55.7` as a peer dependency. Keep Svelte installed in your application; do not replace the package/bootstrap install command with a Svelte install command.

Svelte 5.55.7 is the patched baseline for the published [SSR spread-attribute](https://github.com/sveltejs/svelte/security/advisories/GHSA-pr6f-5x2q-rwfp) and [DOM-clobbering](https://github.com/sveltejs/svelte/security/advisories/GHSA-rcqx-6q8c-2c42) advisories. Keep Svelte updated within the supported 5.x range; the minimum is not a guarantee against future advisories.

## Bootstrap CSS

Bootstrap CSS is expected to be provided by your application.

Import Bootstrap CSS in your app entry point or root layout:

```javascript
import 'bootstrap/dist/css/bootstrap.min.css';
```

Or use Bootstrap SCSS from your app stylesheet/build pipeline:

```scss
@import 'bootstrap/scss/bootstrap';
```

For custom colors, breakpoints, spacing or column counts, see [Custom Bootstrap Sass maps](#custom-bootstrap-sass-maps).

## Quick start

```svelte
<script>
    import { Alert, Button, Card, Modal } from '@winkintel/bootstrap-svelte';

    let showModal = $state(false);
</script>

<Alert colorVariant="primary" isDismissible>Welcome to Bootstrap Svelte!</Alert>

<Card.Root>
    <Card.Header>
        <Card.Title>Getting Started</Card.Title>
    </Card.Header>
    <Card.Body>
        <Card.Text>This is a card built with Bootstrap Svelte components.</Card.Text>
        <Button colorVariant="primary" onclick={() => (showModal = true)}>Open Modal</Button>
    </Card.Body>
</Card.Root>

<Modal.Root isShown={showModal} onHide={() => (showModal = false)}>
    <Modal.Dialog>
        <Modal.Content>
            <Modal.Header>
                <Modal.Title>Modal Title</Modal.Title>
            </Modal.Header>
            <Modal.Body>Modal content goes here.</Modal.Body>
            <Modal.Footer>
                <Button colorVariant="secondary" onclick={() => (showModal = false)}>Close</Button>
            </Modal.Footer>
        </Modal.Content>
    </Modal.Dialog>
</Modal.Root>
```

## Available components

### Layout

- `Container`
- `Row`
- `Col`
- `Collapse`
- `collapseAria` attachment

### Content

- `Accordion`
- `Alert`
- `Badge`
- `Card`
- `ListGroup`
- `Placeholder`
- `ProgressBar`
- `ProgressStacked`
- `Spinner`
- `Table`

### Navigation

- `Breadcrumb`
- `Nav`
- `Navbar`
- `Pagination`
- `scrollspy` attachment
- `Tab`

### Interactive

- `Button`
- `ButtonGroup`
- `ButtonToolbar`
- `ButtonCheck`
- `Carousel`
- `CloseButton`
- `Dropdown`
- `Modal`
- `Offcanvas`
- `Popover`
- `Toast`
- `Tooltip`

### Forms and utilities

- `Form`
- Form controls and input groups
- `Portal`
- `BreakpointListener`
- CSS/class/style utilities

## Notes for SvelteKit and SSR

Bootstrap Svelte is designed for Svelte 5 projects, including SvelteKit applications. Bootstrap CSS should be imported through the consuming app's normal CSS pipeline.

Interactive components are implemented as Svelte components rather than requiring consumers to wire Bootstrap's JavaScript snippets manually. If you find an SSR or hydration edge case, please open an issue with a minimal reproduction.

## Status and feedback

Feedback from Svelte developers is very welcome. Useful feedback includes:

- Component API ergonomics
- Svelte 5 idioms and runes compatibility
- Accessibility issues
- SvelteKit/SSR edge cases
- Missing Bootstrap components or variants
- README/docs gaps

Please use [GitHub Issues](https://github.com/WinkIntel/bootstrap-svelte/issues) for bugs, feature requests, and design/API feedback.

## Local development

```bash
pnpm install
pnpm dev          # starts the SvelteKit showcase on http://localhost:5176
pnpm lint
pnpm check-types
pnpm test
pnpm build
npm pack --dry-run
```

## Project structure

```text
bootstrap-svelte/
├── src/
│   ├── lib/        # component library source
│   └── routes/     # SvelteKit showcase/docs app
├── static/         # showcase static assets
├── dist/           # generated package output
└── package.json
```

## Testing

Components are tested with:

- Vitest
- `@testing-library/svelte`
- `@testing-library/jest-dom`

Example:

```typescript
import { render, screen } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import Button from './button.svelte';

test('renders button with correct variant', () => {
    render(Button, {
        props: {
            colorVariant: 'primary',
            children: createRawSnippet(() => ({
                render: () => 'Click me'
            }))
        }
    });

    const button = screen.getByRole('button');
    expect(button).toHaveClass('btn btn-primary');
    expect(button).toHaveTextContent('Click me');
});
```

## TypeScript

Public types can be imported from the package:

```typescript
import type { ButtonRootProps } from '@winkintel/bootstrap-svelte';
```

### Custom Bootstrap Sass maps

Stock Bootstrap needs no configuration or migration. If you compile your own CSS, keep the Sass values, TypeScript keys and runtime layout in sync. For example, this Bootstrap 5.3.9 build adds a color, a breakpoint and a spacer, and uses a 16-column grid.

```scss
@import 'bootstrap/scss/functions';
@import 'bootstrap/scss/variables';

$theme-colors: map-merge($theme-colors, ('brand': #663399));
$grid-breakpoints: map-merge($grid-breakpoints, ('3xl': 1600px));
$container-max-widths: map-merge($container-max-widths, ('3xl': 1520px));
$spacers: map-merge($spacers, (8: 4rem));
$grid-columns: 16;

// Alert and ListGroup read three additional CSS variables per color.
@import 'bootstrap/scss/variables-dark';
@import 'bootstrap/scss/maps';
$theme-colors-text: map-merge($theme-colors-text, ('brand': #241438));
$theme-colors-bg-subtle: map-merge($theme-colors-bg-subtle, ('brand': #eee8ff));
$theme-colors-border-subtle: map-merge($theme-colors-border-subtle, ('brand': #c9b7ef));

@import 'bootstrap/scss/bootstrap';
```

Load your compiled stylesheet in place of stock Bootstrap CSS. In a declaration file included by your app, such as `src/app.d.ts`, augment the package root once. Specify the **final set of keys** for each map and the **final column count** for the grid. Omitted properties keep their defaults.

```ts
import type { DefaultThemeColor, DefaultGridBreakpoint, DefaultSpacer } from '@winkintel/bootstrap-svelte';

declare module '@winkintel/bootstrap-svelte' {
    interface TypeOverrides {
        themeColors: DefaultThemeColor | 'brand';
        gridBreakpoints: DefaultGridBreakpoint | '3xl';
        spacers: DefaultSpacer | 8;
        gridColumns: 16;
    }
}
```

The `.d.ts` file must be a module. Keep a top-level import like the `import type` above, or add `export {};` if you only use replacement literals. Otherwise `declare module` replaces the package declarations and named imports can fail.

To replace a map, list just its keys, for example `themeColors: 'ocean' | 'dark'` or `spacers: 2 | 'roomy'`. To remove keys, use `Exclude<DefaultGridBreakpoint, 'xxl'>` or `Exclude<DefaultSpacer, 5>`. You can combine removal and addition with `Exclude<DefaultThemeColor, 'light' | 'dark'> | 'brand'`. Make the corresponding changes in Sass before importing its maps.

TypeScript erases the declaration. For custom grid settings, call `setBootstrapLayout` in a parent component during initialization. Supply the complete breakpoint map in pixels whenever the names or widths change, and the column count whenever it changes. Color and spacer changes alone need no runtime setup.

```svelte
<script lang="ts">
    import { Button, Col, Row, setBootstrapLayout, type Spacer } from '@winkintel/bootstrap-svelte';

    setBootstrapLayout(() => ({
        gridBreakpoints: { xs: 0, sm: 576, md: 768, lg: 992, xl: 1200, xxl: 1400, '3xl': 1600 },
        gridColumns: 16
    }));

    const padding: `p-${Spacer}` = 'p-8';
</script>

<Row cols={{ xs: 1, '3xl': 2 }} class={padding}>
    <Col sizing={{ xs: 16, '3xl': 8 }} offset={{ '3xl': 1 }}>
        <Button colorVariant="outline-brand">Save</Button>
    </Col>
</Row>
```

Module augmentation applies to the whole TypeScript program. Each `setBootstrapLayout` call starts from stock defaults and configures descendants through Svelte context. The getter can read reactive state or return a class instance with reactive fields. Initialize its inputs before calling `setBootstrapLayout`. The first read validates the options immediately, even without descendants and during server rendering. Descendants share that derived result so the getter runs only once at setup. Reactive changes are validated on the next read. Invalid options throw a `RangeError`. Return `{}` for defaults.

Without runtime configuration, components use the stock layout even if TypeScript accepts a custom key such as `3xl`.

- `Col` and `Row` check map keys against the layout. They skip unknown entries, so `<Col sizing={{ '3xl': 8 }} />` renders a plain `col`. Set `gridColumns` for custom `Col` size and offset limits.
- `Navbar.Root` and `Offcanvas.Root` need the actual widths for media queries. An unknown `expandOnBreakpoint` gives `navbar-expand` (always expanded). An unknown `showOnBreakpoint` behaves like omission, inheriting a parent Navbar’s mode or remaining a standalone overlay.
- `Container`, `Nav.Root`, `ListGroup.Root`, responsive `Table.Root` and `Modal.Dialog` emit classes for nonzero names without looking up widths, for example `container-3xl` and `modal-fullscreen-3xl-down`. They still need the map if the zero key changes. Otherwise they continue to treat `xs` as zero.

### Map constraints

- **Keys** — Use literal strings suitable for Bootstrap class suffixes. Spacer keys can also be nonnegative integer literals. Use `Spacer` in template literal types for utilities such as `gap-${Spacer}` or `p-${Spacer}`. Ordinary `class` props remain open. Broad primitives and invalid override shapes resolve to `never` for the affected type. TypeScript cannot check your stylesheet.
- **Grid** — Supply one integer literal from 1 to 64 (default `DefaultGridColumns` is 12). The cap bounds TypeScript tuple expansion. `GridSize` spans 1 through the count and `GridOffset` spans 0 through one less. The historical aliases `OneToTwelve` and `ZeroToEleven` follow `GridSize` and `GridOffset`. `ZeroToFive` stays numeric (0–5) regardless of `Spacer`. Bootstrap omits the redundant base `.offset-0` rule. Use a responsive zero to reset an earlier offset. Row counts remain 1–6 or `auto` under `$grid-row-columns`. Order remains 0–5, `first` or `last` under Bootstrap's order utilities.
- **Breakpoints** — Use ASCII letters, digits, underscores and hyphens. TypeScript and the runtime both check breakpoint names. Give Sass ascending, distinct, nonnegative widths starting at zero. The runtime finds the zero key by value, so `{ phone: 0, wide: 940 }` produces `col-8` for `phone: 8`. Keep `$container-max-widths` aligned for responsive containers. The numeric `BreakpointEnum`, `BreakpointListener` and its query table retain their stock meanings.
- **Offcanvas.Root** — `showOnBreakpoint` excludes `xs` by default, even when you add breakpoints. If zero moves, declare the new key in `TypeOverrides`, for example `zeroBreakpoint: 'phone'` for a renamed key. With the stock names and `sm: 0, xs: 480`, declare just `zeroBreakpoint: 'sm'`. This rejects `sm` and allows `showOnBreakpoint="xs"` to use `offcanvas-xs` for an inline panel from 480px.

    The optional `zeroBreakpoint` affects only the type of `showOnBreakpoint`. Supply one `BaseBreakpoint` key. An invalid key or union leaves no responsive options. Keep the designation in sync with Sass and `setBootstrapLayout`. The runtime validates the actual widths, finds zero by value and treats a zero width like an omitted prop.

- **Modal.Dialog** — A breakpoint makes the dialog fullscreen below its minimum. A zero minimum adds no fullscreen class. The prop reserves `fullscreenOnBreakpoint="always"` for fullscreen at every width, even if you declare a custom breakpoint named `always`. Choose another name to target that breakpoint on this prop.
- **Colors** — `BaseColorVariant` drives theme modifiers, including solid and outline buttons, and the theme portion of background, border, text and text-background utilities. Button `link` and Alert/Badge `none` retain their special meanings. Check contrast for custom Navbar and ProgressBar fills. For dark mode, also configure the three corresponding `-dark` maps. Subtle and emphasis utility classes have separate utility maps. Table row, cell and table colors follow Bootstrap's independent `$table-variants` defaults, while table borders use `BorderColorVariant`. Use `class` for independent custom utilities and table variants.

Alert and Badge recognize only stock Bootstrap colors in `class`. A custom class alone leaves the default `alert-primary` or `text-bg-primary` in place. Use `<Alert colorVariant="brand" />` and `<Badge colorVariant="text-bg-brand" />`, or pair `colorVariant="none"` with your own class, as in `<Badge colorVariant="none" class="bg-brand" />`.

If you remove `primary` from `$theme-colors`, supply an explicit variant or `none` wherever you use Alert or Badge. Their defaults still refer to `primary`.

## Browser support

Bootstrap Svelte targets modern browsers that support:

- Svelte ≥ 5.55.7 and < 6
- Bootstrap 5
- ES2020+ JavaScript features

## License

Licensed under the [Apache License 2.0](./LICENSE.md).

Copyright 2026 Wink, Inc.

## Acknowledgments

- [Bootstrap](https://getbootstrap.com/)
- [Svelte](https://svelte.dev/)
- [Vitest](https://vitest.dev/)
- [Testing Library](https://testing-library.com/)
