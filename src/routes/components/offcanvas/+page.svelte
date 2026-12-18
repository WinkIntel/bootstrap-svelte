<script lang="ts">
    import { Button, Offcanvas } from '$lib/index.js';
    import SyntaxHighlighter from '../../(common)/SyntaxHighlighter.svelte';
    import OffcanvasPlayground from './OffcanvasPlayground.svelte';
    import OffcanvasTriggersExample from './OffcanvasTriggersExample.svelte';

    const triggerExampleCode = `<script lang="ts">
    import { Button, Offcanvas } from '@winkintel/bootstrap-svelte';
    let open = $state(false);
    let trigger: HTMLElement | null = $state(null);
\u003c/script>

<Button bind:elementRef={trigger} aria-controls="my-panel" aria-expanded={open}
    style="position: relative; z-index: 1042;" onclick={() => open = !open}>
    Toggle Offcanvas
</Button>
<Offcanvas.Root id="my-panel" isShown={open} triggerElements={[trigger]}
    useBackdrop="static" placement="end" onHide={() => open = false}>
    <Offcanvas.Body>Panel content</Offcanvas.Body>
</Offcanvas.Root>`;

    // Toggle states for examples
    let showBasic = $state(false);
    let showStaticBackdrop = $state(false);
    let showTrueBackdrop = $state(false);
    let showFalseBackdrop = $state(false);
    let showScrollable = $state(false);
    let showPlacementStart = $state(false);
    let showPlacementEnd = $state(false);
    let showPlacementTop = $state(false);
    let showPlacementBottom = $state(false);
    let showResponsive = $state(false);

    // Sample code examples for demonstration
    const basicExampleCode = `<Button onclick={toggleOffcanvas}>
  Launch Basic Offcanvas
</Button>

<Offcanvas.Root isShown={showOffcanvas} onHidden={() => showOffcanvas = false}>
    <Offcanvas.Header>
        <Offcanvas.Title>Offcanvas</Offcanvas.Title>
    </Offcanvas.Header>
    <Offcanvas.Body>
        <p>Some text as placeholder. Content can be virtually anything.</p>
        <Button colorVariant="secondary" onclick={() => showOffcanvas = false}>Close</Button>
    </Offcanvas.Body>
</Offcanvas.Root>`;

    const placementExampleCode = `<Button onclick={() => showPlacementStart = true}>
    Offcanvas Start
</Button>
<Offcanvas.Root placement="start" isShown={showPlacementStart} onHidden={() => showPlacementStart = false}>
    <Offcanvas.Header>
        <Offcanvas.Title>Offcanvas Start</Offcanvas.Title>
    </Offcanvas.Header>
    <Offcanvas.Body>Positioned from the left of the screen (or right in RTL languages)</Offcanvas.Body>
</Offcanvas.Root>

<Button onclick={() => showPlacementEnd = true}>
    Offcanvas End
</Button>
<Offcanvas.Root placement="end" isShown={showPlacementEnd} onHidden={() => showPlacementEnd = false}>
    <Offcanvas.Header>
        <Offcanvas.Title>Offcanvas End</Offcanvas.Title>
    </Offcanvas.Header>
    <Offcanvas.Body>Positioned from the right of the screen (or left in RTL languages)</Offcanvas.Body>
</Offcanvas.Root>

<Button onclick={() => showPlacementTop = true}>
    Offcanvas Top
</Button>
<Offcanvas.Root placement="top" isShown={showPlacementTop} onHidden={() => showPlacementTop = false}>
    <Offcanvas.Header>
        <Offcanvas.Title>Offcanvas Top</Offcanvas.Title>
    </Offcanvas.Header>
    <Offcanvas.Body>Positioned from the top of the screen</Offcanvas.Body>
</Offcanvas.Root>

<Button onclick={() => showPlacementBottom = true}>
    Offcanvas Bottom
</Button>
<Offcanvas.Root placement="bottom" isShown={showPlacementBottom} onHidden={() => showPlacementBottom = false}>
    <Offcanvas.Header>
        <Offcanvas.Title>Offcanvas Bottom</Offcanvas.Title>
    </Offcanvas.Header>
    <Offcanvas.Body>Positioned from the bottom of the screen</Offcanvas.Body>
</Offcanvas.Root>`;

    const backdropExampleCode = `<Offcanvas.Root useBackdrop="static" isShown={showStaticBackdrop} onHidden={() => showStaticBackdrop = false}>
    <Offcanvas.Header>
        <Offcanvas.Title>Static Backdrop</Offcanvas.Title>
    </Offcanvas.Header>
    <Offcanvas.Body>
        <p>Click the close button or press escape to close this offcanvas. Clicking outside won't close it.</p>
        <Button colorVariant="secondary" onclick={() => showStaticBackdrop = false}>Close</Button>
    </Offcanvas.Body>
</Offcanvas.Root>

<Offcanvas.Root useBackdrop={true} isShown={showTrueBackdrop} onHidden={() => showTrueBackdrop = false}>
    <Offcanvas.Header>
        <Offcanvas.Title>True Backdrop</Offcanvas.Title>
    </Offcanvas.Header>
    <Offcanvas.Body>
        <p>This offcanvas has a backdrop that you can click outside to close it.</p>
    </Offcanvas.Body>
</Offcanvas.Root>

<Offcanvas.Root useBackdrop={false} isShown={showFalseBackdrop} onHidden={() => showFalseBackdrop = false}>
    <Offcanvas.Header>
        <Offcanvas.Title>False Backdrop</Offcanvas.Title>
    </Offcanvas.Header>
    <Offcanvas.Body>
        <p>There is no backdrop for this offcanvas. You can still interact with the page content.</p>
        <Button colorVariant="secondary" onclick={() => showFalseBackdrop = false}>Close</Button>
    </Offcanvas.Body>
</Offcanvas.Root>`;

    const scrollableExampleCode = `<Offcanvas.Root isBodyScrollable={true} isShown={showScrollable} onHidden={() => showScrollable = false}>
    <Offcanvas.Header>
        <Offcanvas.Title>Scrollable Offcanvas</Offcanvas.Title>
    </Offcanvas.Header>
    <Offcanvas.Body>
        <p>The page body remains scrollable when this offcanvas is open.</p>
        <p>Try scrolling the page while this offcanvas is open.</p>
        <Button colorVariant="secondary" onclick={() => showScrollable = false}>Close</Button>
    </Offcanvas.Body>
</Offcanvas.Root>`;

    const responsiveExampleCode = `<script lang="ts">
    import { Button, Offcanvas } from '@winkintel/bootstrap-svelte';
    let showResponsive = $state(false);
\u003c/script>

<Button colorVariant="primary" class="d-lg-none" onclick={() => (showResponsive = true)}>
    Show related components
</Button>
<Offcanvas.Root showOnBreakpoint="lg" renderResponsiveContent isShown={showResponsive} onHide={() => (showResponsive = false)}>
    <Offcanvas.Header isDismissible>
        <Offcanvas.Title>Related components</Offcanvas.Title>
    </Offcanvas.Header>
    <Offcanvas.Body>
        <nav class="nav" aria-label="Related components">
            <a class="nav-link" href="/components/nav">Nav</a>
            <a class="nav-link" href="/components/navbar">Navbar</a>
        </nav>
    </Offcanvas.Body>
</Offcanvas.Root>`;
</script>

<div class="container-fluid">
    <h1>Offcanvas</h1>
    <p class="lead">Build hidden sidebars into your project for navigation, shopping carts, and more with the offcanvas component.</p>

    <hr class="my-5" />

    <!-- Playground Component -->
    <OffcanvasPlayground />

    <hr class="my-5" />

    <section class="mb-5">
        <h2 class="wk-quick-link">Basic Example</h2>
        <p>
            The Offcanvas component is a sidebar that can be toggled to appear from any edge of the viewport. By default, it appears from the left
            side (start position).
        </p>

        <div class="card mb-3">
            <div class="card-body">
                <Button colorVariant="primary" onclick={() => (showBasic = true)}>Launch Basic Offcanvas</Button>

                <Offcanvas.Root isShown={showBasic} onHidden={() => (showBasic = false)}>
                    <Offcanvas.Header>
                        <Offcanvas.Title>Offcanvas</Offcanvas.Title>
                    </Offcanvas.Header>
                    <Offcanvas.Body>
                        <p>Some text as placeholder. Content can be virtually anything.</p>
                        <Button colorVariant="secondary" onclick={() => (showBasic = false)}>Close</Button>
                    </Offcanvas.Body>
                </Offcanvas.Root>
            </div>
        </div>

        <SyntaxHighlighter code={basicExampleCode} />
    </section>

    <section class="mb-5">
        <h2 class="wk-quick-link">Consumer-controlled triggers</h2>
        <p>
            Pass DOM references through <code>triggerElements</code> when a standalone button or link controls the panel. Use
            <code>bind:this</code> on a native element or <code>bind:elementRef</code> on <code>Button</code>. Your click handler owns visibility; an
            enabled primary press on a listed element (including its descendants) is not treated as an outside dismissal.
        </p>
        <p>
            HTML and SVG element references are supported. The list may contain multiple references and null or undefined entries; a null list means
            no triggers. Remove a reference to revoke ownership; detached elements are ignored and conditional bindings follow replacement elements.
            No extra listeners or global registrations are retained. Keep references reactive when changing the list. Each panel recognizes only its
            own list, and only the top overlay handles dismissal.
        </p>
        <p>
            Native disabled controls (including disabled fieldsets) and elements with <code>aria-disabled="true"</code> do not receive this exemption. Non-primary
            presses retain the existing outside-press behavior. A cancelled or abandoned primary press on an enabled owner leaves the panel unchanged; ownership
            never schedules a later toggle. Without a backdrop, outside presses remain ignored.
        </p>
        <p>
            Ownership does not add click handlers, set ARIA, or raise the trigger above a backdrop. Classes and <code>aria-controls</code> alone do
            not establish ownership. This example uses <code>z-index: 1042</code>, between a single Offcanvas backdrop (1040) and panel (1045). The
            panel covers the trigger where they overlap on narrow screens. Stacked overlays receive higher layers, so this fixed value is only
            suitable for this single-overlay example; consumers control their trigger's stacking context. Keep consumer visibility in sync with
            dismissals using <code>onHide</code>.
        </p>
        <OffcanvasTriggersExample />
        <SyntaxHighlighter code={triggerExampleCode} />
    </section>

    <section class="mb-5">
        <h2 class="wk-quick-link">Placement Options</h2>
        <p>
            Offcanvas supports four different placement options: <code>start</code> (default, left side),
            <code>end</code> (right side), <code>top</code>, and <code>bottom</code>.
        </p>

        <div class="card mb-3">
            <div class="card-body d-flex flex-wrap gap-2">
                <Button colorVariant="primary" class="me-2 mb-2" onclick={() => (showPlacementStart = true)}>Offcanvas Start</Button>
                <Button colorVariant="primary" class="me-2 mb-2" onclick={() => (showPlacementEnd = true)}>Offcanvas End</Button>
                <Button colorVariant="primary" class="me-2 mb-2" onclick={() => (showPlacementTop = true)}>Offcanvas Top</Button>
                <Button colorVariant="primary" class="me-2 mb-2" onclick={() => (showPlacementBottom = true)}>Offcanvas Bottom</Button>

                <Offcanvas.Root placement="start" isShown={showPlacementStart} onHidden={() => (showPlacementStart = false)}>
                    <Offcanvas.Header>
                        <Offcanvas.Title>Offcanvas Start</Offcanvas.Title>
                    </Offcanvas.Header>
                    <Offcanvas.Body>Positioned from the left of the screen (or right in RTL languages)</Offcanvas.Body>
                </Offcanvas.Root>

                <Offcanvas.Root placement="end" isShown={showPlacementEnd} onHidden={() => (showPlacementEnd = false)}>
                    <Offcanvas.Header>
                        <Offcanvas.Title>Offcanvas End</Offcanvas.Title>
                    </Offcanvas.Header>
                    <Offcanvas.Body>
                        <p>This offcanvas slides in from the right (or left in RTL languages).</p>
                        <button class="btn btn-secondary" onclick={() => (showPlacementEnd = false)}>Close</button>
                    </Offcanvas.Body>
                </Offcanvas.Root>

                <Offcanvas.Root placement="top" isShown={showPlacementTop} onHidden={() => (showPlacementTop = false)}>
                    <Offcanvas.Header>
                        <Offcanvas.Title>Offcanvas Top</Offcanvas.Title>
                    </Offcanvas.Header>
                    <Offcanvas.Body>
                        <p>This offcanvas slides in from the top of the screen.</p>
                        <Button colorVariant="secondary" onclick={() => (showPlacementTop = false)}>Close</Button>
                    </Offcanvas.Body>
                </Offcanvas.Root>

                <Offcanvas.Root placement="bottom" isShown={showPlacementBottom} onHidden={() => (showPlacementBottom = false)}>
                    <Offcanvas.Header>
                        <Offcanvas.Title>Offcanvas Bottom</Offcanvas.Title>
                    </Offcanvas.Header>
                    <Offcanvas.Body>
                        <p>This offcanvas slides in from the bottom of the screen.</p>
                        <Button colorVariant="secondary" onclick={() => (showPlacementBottom = false)}>Close</Button>
                    </Offcanvas.Body>
                </Offcanvas.Root>
            </div>
        </div>

        <SyntaxHighlighter code={placementExampleCode} />
    </section>

    <section class="mb-5">
        <h2 class="wk-quick-link">Backdrop Options</h2>
        <p>
            You can control the behavior of the backdrop with the <code>useBackdrop</code> prop. It accepts three values:
            <code>true</code> (default, click outside to dismiss), <code>"static"</code> (backdrop present; outside clicks do not dismiss), or
            <code>false</code>
            (no backdrop). With <code>false</code>, outside clicks do not dismiss the panel. Use Escape (when keyboard dismissal is enabled), a
            dismiss button, the navbar toggler, or the <code>isShown</code> prop to close it. If you need click-away dismissal, enable the backdrop or provide
            your own outside-click handler.
        </p>
        <p>
            When the panel is nested in a <code>Navbar.Root</code>, its <code>Navbar.Toggler</code> can open and close it with any backdrop setting,
            provided the toggler is enabled and remains reachable above the backdrop. A controlling toggler click changes visibility once and does not
            trigger
            <code>onHidePrevented</code>. Clicking outside a panel with a static backdrop still triggers that callback and keeps the panel open.
        </p>

        <div class="card mb-3">
            <div class="card-body d-flex flex-wrap gap-2">
                <Button colorVariant="primary" onclick={() => (showStaticBackdrop = true)} class="me-2 mb-2">Static Backdrop</Button>
                <Button colorVariant="primary" onclick={() => (showTrueBackdrop = true)} class="me-2 mb-2">True Backdrop</Button>
                <Button colorVariant="primary" onclick={() => (showFalseBackdrop = true)} class="me-2 mb-2">False Backdrop</Button>

                <Offcanvas.Root useBackdrop="static" isShown={showStaticBackdrop} onHidden={() => (showStaticBackdrop = false)}>
                    <Offcanvas.Header>
                        <Offcanvas.Title>Static Backdrop</Offcanvas.Title>
                    </Offcanvas.Header>
                    <Offcanvas.Body>
                        <p>Click the close button or press escape to close this offcanvas. Clicking outside won't close it.</p>
                        <Button colorVariant="secondary" onclick={() => (showStaticBackdrop = false)}>Close</Button>
                    </Offcanvas.Body>
                </Offcanvas.Root>

                <Offcanvas.Root useBackdrop={true} isShown={showTrueBackdrop} onHidden={() => (showTrueBackdrop = false)}>
                    <Offcanvas.Header>
                        <Offcanvas.Title>True Backdrop</Offcanvas.Title>
                    </Offcanvas.Header>
                    <Offcanvas.Body>
                        <p>This offcanvas has a backdrop that you can click outside to close it.</p>
                    </Offcanvas.Body>
                </Offcanvas.Root>

                <Offcanvas.Root useBackdrop={false} isShown={showFalseBackdrop} onHidden={() => (showFalseBackdrop = false)}>
                    <Offcanvas.Header>
                        <Offcanvas.Title>False Backdrop</Offcanvas.Title>
                    </Offcanvas.Header>
                    <Offcanvas.Body>
                        <p>There is no backdrop for this offcanvas. You can still interact with the page content.</p>
                        <Button colorVariant="secondary" onclick={() => (showFalseBackdrop = false)}>Close</Button>
                    </Offcanvas.Body>
                </Offcanvas.Root>
            </div>
        </div>

        <SyntaxHighlighter code={backdropExampleCode} />
    </section>

    <section class="mb-5">
        <h2 class="wk-quick-link">Scrollable Body</h2>
        <p>
            By default, the Offcanvas component prevents scrolling of the main body when it's open. You can allow body scrolling by setting the <code
                >isBodyScrollable</code>
            prop to <code>true</code>.
        </p>

        <div class="card mb-3">
            <div class="card-body">
                <Button colorVariant="primary" onclick={() => (showScrollable = true)}>Scrollable Offcanvas</Button>

                <Offcanvas.Root isBodyScrollable={true} isShown={showScrollable} onHidden={() => (showScrollable = false)}>
                    <Offcanvas.Header>
                        <Offcanvas.Title>Scrollable Offcanvas</Offcanvas.Title>
                    </Offcanvas.Header>
                    <Offcanvas.Body>
                        <p>The page body remains scrollable when this offcanvas is open.</p>
                        <p>Try scrolling the page while this offcanvas is open.</p>
                        <Button colorVariant="secondary" onclick={() => (showScrollable = false)}>Close</Button>
                    </Offcanvas.Body>
                </Offcanvas.Root>
            </div>
        </div>

        <SyntaxHighlighter code={scrollableExampleCode} />
    </section>

    <section class="mb-5">
        <h2 class="wk-quick-link">Accessibility and Focus</h2>
        <p>
            Give each panel an <code>Offcanvas.Title</code> or an explicit <code>aria-label</code> or <code>aria-labelledby</code> on
            <code>Offcanvas.Root</code>. The first mounted title with a nonempty ID labels its nearest overlay panel automatically. Generated title
            IDs remain stable during hydration; changing or removing a title updates the association. Explicit naming attributes, including null or
            empty opt-outs, take precedence. A panel without a title or an explicit name remains unnamed. Supply an explicit
            <code>aria-label</code> or <code>aria-labelledby</code> if an initially shown panel must be named in server-rendered markup before hydration.
        </p>
        <p>
            Modal overlays retain valid focus already placed inside, otherwise prefer an available explicit <code>autofocus</code> target (including
            <code>tabindex="-1"</code>), then the first sequential control or the panel itself. Tab and Shift+Tab wrap within the top modal overlay.
            Dismissal or removal restores focus to an available opener or a surviving overlay. A panel with
            <code>isBodyScrollable</code> enabled and <code>useBackdrop</code> disabled is nonmodal and leaves page keyboard focus usable without
            entry, trapping or restoration. Responsive inline crossings stop focus management while preserving focus in still-visible content unless a
            surviving modal overlay needs focus; generated title associations are omitted inline. Use <code>onShow</code>, <code>onShown</code>,
            <code>onHide</code>, and
            <code>onHidden</code> for lifecycle callbacks.
        </p>
        <p>
            Open shadow focus scopes remain traversable. Embedded content keeps native traversal, with sequential recovery when focus returns to the
            containing document; pointer interactions remain consumer-controlled. Closed-shadow internals, complex slot combinations, cross-origin
            frame internals, browser-chrome exits, and Safari/Firefox keyboard settings have not been validated.
        </p>
    </section>

    <section class="mb-5">
        <h2 class="wk-quick-link">Responsive Behaviors</h2>
        <p>
            The Offcanvas component can be configured to behave responsively using the <code>showOnBreakpoint</code> prop. When set, the component
            will be visible as a regular element at or above the specified breakpoint, and will behave as an offcanvas below it. The inline panel
            omits <code>role="dialog"</code> and <code>aria-modal</code>; those attributes apply only while it is shown as an overlay.
        </p>
        <p>
            Omit <code>showOnBreakpoint</code> for a standalone overlay or to inherit a parent Navbar’s mode. For always-inline Navbar content, also
            omit <code>expandOnBreakpoint</code> on <code>Navbar.Root</code> or set it to the zero breakpoint (<code>xs</code> by default).
        </p>
        <p>
            Stock Bootstrap supports <code>sm</code> through <code>xxl</code> for responsive panels. If your theme gives <code>xs</code> a positive
            minimum, set <code>TypeOverrides.zeroBreakpoint</code> to the new zero key as described in <a href="/theming">Theming</a>. TypeScript
            excludes that key from <code>showOnBreakpoint</code>. At runtime a zero width behaves like omission.
        </p>

        <h3 class="h5">Rendering navigation before hydration</h3>
        <p>
            By default, a closed responsive panel is absent from the server HTML and stays unmounted on narrow screens until opened. For plain
            navigation, set <code>renderResponsiveContent</code> on <code>Offcanvas.Root</code> so Bootstrap CSS can display the links inline on wide
            screens even without JavaScript. This requires a positive breakpoint set with <code>showOnBreakpoint</code>
            or inherited from <code>Navbar.Root</code> through <code>expandOnBreakpoint</code>.
        </p>
        <p>
            This option applies only to the initial render. On narrow screens, CSS hides the mounted content until the panel opens. Dismissing it
            still unmounts the content. <strong>Leave the option off for forms.</strong> CSS-hidden controls still participate in native validation
            and <code>FormData</code>, so an empty required field can block submission before the panel first opens.
        </p>
        <p>
            A bound <code>elementRef</code> points to the mounted panel and clears when it unmounts. While closed, the panel may be absent. After
            hydration, <code>Navbar.Toggler</code> automatically includes the panel ID in <code>aria-controls</code> while the panel is mounted. For a
            server-rendered association, give the panel an explicit <code>id</code> and pass that ID as <code>aria-controls</code> on the toggler. This
            override persists even when the panel unmounts. Bootstrap hides the toggler when the Navbar expands inline. On narrow screens, toggling requires
            JavaScript.
        </p>

        <div class="card mb-3">
            <div class="card-body">
                <p>Below <code>lg</code>, use the button to open the same links in an overlay.</p>
                <Button colorVariant="primary" class="d-lg-none" onclick={() => (showResponsive = true)}>Show related components</Button>
                <Offcanvas.Root showOnBreakpoint="lg" renderResponsiveContent isShown={showResponsive} onHide={() => (showResponsive = false)}>
                    <Offcanvas.Header isDismissible>
                        <Offcanvas.Title>Related components</Offcanvas.Title>
                    </Offcanvas.Header>
                    <Offcanvas.Body>
                        <nav class="nav" aria-label="Related components">
                            <a class="nav-link" href="/components/nav">Nav</a>
                            <a class="nav-link" href="/components/navbar">Navbar</a>
                        </nav>
                    </Offcanvas.Body>
                </Offcanvas.Root>
            </div>
        </div>

        <SyntaxHighlighter code={responsiveExampleCode} />
    </section>

    <hr class="my-5" />

    <section class="mb-5 wk-api-section" id="api">
        <h2 class="wk-quick-link">API Reference</h2>

        <h3 class="h5 mt-4">Offcanvas.Root Props</h3>
        <div class="table-responsive">
            <table data-props-type="OffcanvasRootProps" class="table table-sm">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Type</th>
                        <th>Default</th>
                        <th>Description</th>
                    </tr>
                </thead>
                <tbody class="table-group-divider">
                    <tr>
                        <td><code>class</code></td>
                        <td><code>string</code></td>
                        <td>-</td>
                        <td>Additional CSS classes to apply to the component</td>
                    </tr>
                    <tr>
                        <td><code>dir</code></td>
                        <td><code>'ltr' | 'rtl'</code></td>
                        <td><code>'ltr'</code></td>
                        <td>Text direction, affects the side from which the offcanvas appears</td>
                    </tr>
                    <tr>
                        <td><code>elementRef</code></td>
                        <td><code>HTMLElement | null</code></td>
                        <td><code>null</code></td>
                        <td>Reference to the DOM element</td>
                    </tr>
                    <tr>
                        <td><code>id</code></td>
                        <td><code>string</code></td>
                        <td>Auto-generated</td>
                        <td>Unique identifier for the offcanvas</td>
                    </tr>
                    <tr>
                        <td><code>isBodyScrollable</code></td>
                        <td><code>boolean</code></td>
                        <td><code>false</code></td>
                        <td>When true, allows scrolling the main page body when offcanvas is open</td>
                    </tr>
                    <tr>
                        <td><code>isKeyboardDismissible</code></td>
                        <td><code>boolean</code></td>
                        <td><code>true</code></td>
                        <td>When true, allows closing the offcanvas with the Escape key</td>
                    </tr>
                    <tr>
                        <td><code>isShown</code></td>
                        <td><code>boolean</code></td>
                        <td><code>false</code></td>
                        <td>Controls the visibility of the offcanvas</td>
                    </tr>
                    <tr>
                        <td><code>placement</code></td>
                        <td><code>'start' | 'end' | 'top' | 'bottom'</code></td>
                        <td><code>'start'</code></td>
                        <td>Determines the edge of the screen from which the offcanvas appears</td>
                    </tr>
                    <tr>
                        <td><code>renderResponsiveContent</code></td>
                        <td><code>boolean</code></td>
                        <td><code>false</code></td>
                        <td
                            >Include closed content in the initial render, including SSR, for a positive explicit or inherited breakpoint. Dismissal
                            still unmounts it.</td>
                    </tr>
                    <tr>
                        <td><code>showOnBreakpoint</code></td>
                        <td><code>'sm' | 'md' | 'lg' | 'xl' | 'xxl'</code> by default</td>
                        <td><code>undefined</code></td>
                        <td
                            >Inline at or above a positive minimum. Omit to inherit a parent Navbar’s mode or keep a standalone overlay. At runtime
                            the zero breakpoint behaves like omission.</td>
                    </tr>
                    <tr>
                        <td><code>triggerElements</code></td>
                        <td><code>readonly (Element | null | undefined)[] | null</code></td>
                        <td><code>[]</code></td>
                        <td
                            >DOM references to consumer-controlled triggers. Enabled primary presses leave visibility to the consumer click handler.</td>
                    </tr>
                    <tr>
                        <td><code>useBackdrop</code></td>
                        <td><code>'static' | boolean</code></td>
                        <td><code>true</code></td>
                        <td
                            >Controls backdrop behavior: true (default, clickable), "static" (not clickable), false (no backdrop or outside-click
                            dismissal)</td>
                    </tr>
                    <tr>
                        <td><code>onHide</code></td>
                        <td><code>EventListener</code></td>
                        <td>-</td>
                        <td>Callback when the offcanvas begins hiding</td>
                    </tr>
                    <tr>
                        <td><code>onHidePrevented</code></td>
                        <td><code>EventListener</code></td>
                        <td>-</td>
                        <td
                            >Callback when the offcanvas is shown, its backdrop is static and a click outside of the offcanvas is performed. The event
                            is also fired when the escape key is pressed and the keyboard option is set to false.</td>
                    </tr>
                    <tr>
                        <td><code>onHidden</code></td>
                        <td><code>EventListener</code></td>
                        <td>-</td>
                        <td>Callback when the offcanvas has finished hiding</td>
                    </tr>
                    <tr>
                        <td><code>onShow</code></td>
                        <td><code>EventListener</code></td>
                        <td>-</td>
                        <td>Callback when the offcanvas begins showing</td>
                    </tr>
                    <tr>
                        <td><code>onShown</code></td>
                        <td><code>EventListener</code></td>
                        <td>-</td>
                        <td>Callback when the offcanvas has finished showing</td>
                    </tr>
                </tbody>
            </table>
        </div>

        <h3 class="h5 mt-4">Offcanvas.Header Props</h3>
        <div class="table-responsive">
            <table data-props-type="OffcanvasHeaderProps" class="table table-sm">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Type</th>
                        <th>Default</th>
                        <th>Description</th>
                    </tr>
                </thead>
                <tbody class="table-group-divider">
                    <tr>
                        <td><code>class</code></td>
                        <td><code>string</code></td>
                        <td>-</td>
                        <td>Additional CSS classes to apply to the component</td>
                    </tr>
                    <tr>
                        <td><code>elementRef</code></td>
                        <td><code>HTMLElement | null</code></td>
                        <td><code>null</code></td>
                        <td>Reference to the DOM element</td>
                    </tr>
                    <tr>
                        <td><code>isDismissible</code></td>
                        <td><code>boolean</code></td>
                        <td><code>false</code></td>
                        <td>When true, displays a close button in the header</td>
                    </tr>
                </tbody>
            </table>
        </div>

        <h3 class="h5 mt-4">Offcanvas.Title Props</h3>
        <div class="table-responsive">
            <table data-props-type="OffcanvasTitleProps" class="table table-sm">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Type</th>
                        <th>Default</th>
                        <th>Description</th>
                    </tr>
                </thead>
                <tbody class="table-group-divider">
                    <tr>
                        <td><code>class</code></td>
                        <td><code>string</code></td>
                        <td>-</td>
                        <td>Additional CSS classes to apply to the component</td>
                    </tr>
                    <tr>
                        <td><code>elementRef</code></td>
                        <td><code>HTMLElement | null</code></td>
                        <td><code>null</code></td>
                        <td>Reference to the DOM element</td>
                    </tr>
                    <tr>
                        <td><code>level</code></td>
                        <td><code>1 | 2 | 3 | 4 | 5 | 6</code></td>
                        <td><code>5</code></td>
                        <td>Heading level to use for the title (h1-h6)</td>
                    </tr>
                </tbody>
            </table>
        </div>

        <h3 class="h5 mt-4">Offcanvas.Body Props</h3>
        <div class="table-responsive">
            <table data-props-type="OffcanvasBodyProps" class="table table-sm">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Type</th>
                        <th>Default</th>
                        <th>Description</th>
                    </tr>
                </thead>
                <tbody class="table-group-divider">
                    <tr>
                        <td><code>class</code></td>
                        <td><code>string</code></td>
                        <td>-</td>
                        <td>Additional CSS classes to apply to the component</td>
                    </tr>
                    <tr>
                        <td><code>elementRef</code></td>
                        <td><code>HTMLElement | null</code></td>
                        <td><code>null</code></td>
                        <td>Reference to the DOM element</td>
                    </tr>
                </tbody>
            </table>
        </div>

        <h3 class="h5 mt-4">CSS Classes</h3>
        <p>The component applies Bootstrap's offcanvas classes based on the provided props:</p>
        <ul>
            <li><code>offcanvas</code> - Base class for the Offcanvas component</li>
            <li>
                <code>offcanvas-[breakpoint]</code> - Applied for positive minima (<code>sm</code> through <code>xxl</code> by default)
            </li>
            <li><code>offcanvas-[placement]</code> - Position classes (start, end, top, bottom)</li>
            <li><code>show</code> - Applied when the offcanvas is visible</li>
            <li><code>offcanvas-header</code> - Applied to Offcanvas.Header components</li>
            <li><code>offcanvas-title</code> - Applied to Offcanvas.Title components</li>
            <li><code>offcanvas-body</code> - Applied to Offcanvas.Body components</li>
            <li><code>offcanvas-backdrop</code> - Applied to the backdrop when enabled</li>
        </ul>

        <h3 class="h5 mt-4">Responsive Behavior</h3>
        <p>The Offcanvas component can be configured for responsive behavior:</p>
        <ul>
            <li>
                When <code>showOnBreakpoint</code> is set, the component appears as a regular element on screens at or above the specified breakpoint
            </li>
            <li>On screens below the breakpoint, it behaves as a regular offcanvas that must be toggled to appear</li>
            <li>This enables creating responsive sidebar-like layouts that collapse into an offcanvas on smaller screens</li>
        </ul>
    </section>
</div>
