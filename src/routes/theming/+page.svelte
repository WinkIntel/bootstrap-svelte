<script lang="ts">
    import { site } from '../(common)/site.js';
    import SyntaxHighlighter from '../(common)/SyntaxHighlighter.svelte';

    const cssImportCode = `import 'bootstrap/dist/css/bootstrap.min.css';`;
    const scssCode = `// app.scss
$primary: #563d7c;
$border-radius: .5rem;

@import 'bootstrap/scss/bootstrap';`;
    const sassMapsCode = `@import 'bootstrap/scss/functions';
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

@import 'bootstrap/scss/bootstrap';`;
    const typeOverridesCode = `import type { DefaultThemeColor, DefaultGridBreakpoint, DefaultSpacer } from '@winkintel/bootstrap-svelte';

declare module '@winkintel/bootstrap-svelte' {
    interface TypeOverrides {
        themeColors: DefaultThemeColor | 'brand';
        gridBreakpoints: DefaultGridBreakpoint | '3xl';
        spacers: DefaultSpacer | 8;
        gridColumns: 16;
    }
}`;
    const layoutCode = `<script lang="ts">
    import { Button, Col, Row, setBootstrapLayout, type Spacer } from '@winkintel/bootstrap-svelte';

    setBootstrapLayout(() => ({
        gridBreakpoints: { xs: 0, sm: 576, md: 768, lg: 992, xl: 1200, xxl: 1400, '3xl': 1600 },
        gridColumns: 16
    }));

    const padding: \`p-\${Spacer}\` = 'p-8';
\u003c/script>

<Row cols={{ xs: 1, '3xl': 2 }} class={padding}>
    <Col sizing={{ xs: 16, '3xl': 8 }} offset={{ '3xl': 1 }}>
        <Button colorVariant="outline-brand">Save</Button>
    </Col>
</Row>`;
    const themeCode = `<div data-bs-theme="dark">
    <Button colorVariant="primary">Dark themed action</Button>
</div>`;
</script>

<div>
    <div class="mb-5">
        <h1>Theming</h1>
        <p class="lead">Bootstrap Svelte follows Bootstrap's design tokens instead of shipping a separate theme layer.</p>
        <hr />
    </div>

    <section class="mb-5">
        <h2 class="wk-quick-link">Bootstrap CSS</h2>
        <p>Consumers must include Bootstrap CSS once in their application. The components emit Bootstrap-compatible classes and markup.</p>
        <SyntaxHighlighter code={cssImportCode} label="Bootstrap CSS import" />
    </section>

    <section class="mb-5">
        <h2 class="wk-quick-link">SCSS Variables</h2>
        <p>Override Bootstrap Sass variables before importing Bootstrap if your build pipeline compiles SCSS.</p>
        <SyntaxHighlighter code={scssCode} label="Bootstrap SCSS variables example" language="scss" />
    </section>

    <section class="mb-5">
        <h2 class="wk-quick-link">Custom Bootstrap Sass maps</h2>
        <p>
            Stock Bootstrap needs no setup beyond its CSS. This example adds the <code>brand</code> color, the <code>3xl</code> breakpoint and spacer
            <code>8</code>. It also switches the grid from 12 to 16 columns.
        </p>

        <h3 class="h5">Compile the stylesheet</h3>
        <p>
            Compile <code>app.scss</code> with Bootstrap 5.3 and load the result in place of the prebuilt CSS. Keep
            <code>$container-max-widths</code> in sync with the breakpoints.
        </p>
        <SyntaxHighlighter code={sassMapsCode} label="Custom Bootstrap Sass maps" language="scss" />

        <h3 class="h5 mt-4">Declare the keys in TypeScript</h3>
        <p>
            Augment <code>TypeOverrides</code> once at the package root in a file your app includes, such as <code>src/app.d.ts</code>. Each property
            gives the final set of keys or column count for the whole TypeScript program. Omitted properties keep their defaults.
        </p>
        <SyntaxHighlighter code={typeOverridesCode} label="TypeScript declarations for custom Bootstrap maps" language="javascript" />
        <p class="mt-3">
            Extend a map with a union of its default type and new keys. To replace it, list only the final keys, as in
            <code>spacers: 2 | 'roomy'</code>. To remove a key, use <code>Exclude&lt;DefaultGridBreakpoint, 'xxl'&gt;</code>. Mirror these changes in
            Sass before importing Bootstrap’s maps. TypeScript cannot check the compiled CSS.
        </p>

        <h3 class="h5 mt-4">Configure the grid in a parent component</h3>
        <p>
            Color and spacer changes alone need no runtime setup. TypeScript declarations disappear at runtime, so call
            <code>setBootstrapLayout</code> during parent initialization when the grid changes.
        </p>
        <p>
            If breakpoint names or widths change, supply the complete map of minimum widths in pixels. Include <code>gridColumns</code> if the column count
            changes. Each call starts from stock defaults and applies to descendants through Svelte context, including during server rendering.
        </p>
        <SyntaxHighlighter code={layoutCode} label="Svelte grid with custom breakpoints, columns, spacing and color" />

        <h3 class="h5 mt-4">Limits and caveats</h3>
        <ul>
            <li>
                Use literal class suffixes. Spacers also accept nonnegative integer literals. A broad override like <code>themeColors: string</code>
                makes the affected type <code>never</code>. Use <code>Spacer</code> to check utility strings because <code>class</code> accepts any string.
            </li>
            <li>
                Use letters, digits, underscores and hyphens in breakpoint names. Give Sass distinct, ascending widths starting at zero. The zero
                breakpoint produces base classes like <code>col-8</code> even if you rename <code>xs</code>. Offcanvas requires a positive minimum.
            </li>
            <li>
                Use one integer literal from 1 to 64 for <code>gridColumns</code>. With 16 columns, sizes run from 1 to 16 and offsets from 0 to 15.
                Row counts stay at 1–6 or <code>auto</code> and order at 0–5, <code>first</code> or <code>last</code>.
            </li>
            <li>
                Alert and ListGroup need the three companion color maps shown above. For dark mode, configure their <code>-dark</code> counterparts
                too. If you remove <code>primary</code>, give Alert and Badge an explicit variant or <code>none</code>. Table variants, subtle
                utilities and emphasis utilities use separate maps.
            </li>
        </ul>
        <p>
            For validation rules and component details, see
            <a href="{site.repositoryUrl}#custom-bootstrap-sass-maps">Custom Bootstrap Sass maps in the README</a>.
        </p>
    </section>

    <section class="mb-5">
        <h2 class="wk-quick-link">CSS Variables and Color Modes</h2>
        <p>
            Bootstrap 5.3 exposes runtime CSS variables and supports <code>data-bs-theme</code>. Use those primitives for light, dark, or scoped theme
            regions.
        </p>
        <SyntaxHighlighter code={themeCode} label="Bootstrap data-bs-theme example" />
    </section>

    <section class="mb-5">
        <h2 class="wk-quick-link">Contrast Responsibilities</h2>
        <p>
            Some Bootstrap utility combinations, especially outline warning, outline info, and outline light on white backgrounds, can miss WCAG AA
            text contrast before hover or active states. Prefer contrast-safe combinations in production, or override the relevant Bootstrap CSS
            variables for the preview surface.
        </p>
    </section>
</div>
