<!--
@component
## Breadcrumb.Root
Root breadcrumb component that contains breadcrumb items.

@example
```svelte
<Breadcrumb.Root>
    <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
    <Breadcrumb.Item href="/library">Library</Breadcrumb.Item>
    <Breadcrumb.Item isActive={true}>Data</Breadcrumb.Item>
</Breadcrumb.Root>
```

@example
```svelte
<Breadcrumb.Root divider="›">
    <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
    <Breadcrumb.Item href="/library">Library</Breadcrumb.Item>
    <Breadcrumb.Item isActive={true}>Data</Breadcrumb.Item>
</Breadcrumb.Root>
```

### Props
- `ariaLabel` (string): Optional. ARIA label for the breadcrumb navigation. Defaults to "breadcrumb".
- `class` (string): Optional. Additional CSS classes.
- `divider` (string): Optional. Custom divider character or string.
- `elementRef` (HTMLElement): Optional. Reference to the DOM element.
- `id` (string): Optional. Unique ID for the breadcrumb element.
- `style` (string): Optional. Additional inline styles.
-->
<script lang="ts">
    import { uniqueClsx } from '$lib/common/css.js';
    import { BreadcrumbRootState, initBreadcrumbRootState } from './breadcrumb.svelte.js';
    import type { Breadcrumb as BreadcrumbTypes } from './index.js';

    // Generate a unique ID for the component, in case one is not provided
    const uid = $props.id();

    let {
        ariaLabel = 'breadcrumb',
        children,
        class: classValues,
        divider,
        elementRef = $bindable(null),
        id = `breadcrumb-${uid}`,
        style,
        ...restOfProps
    }: BreadcrumbTypes.RootProps = $props();

    const _rootState: BreadcrumbRootState = initBreadcrumbRootState({
        get id() {
            return id;
        }
    });

    // Recognize complete image content tokens; don't let divider supply style declarations.
    const cssWhitespace = /[ \t\r\n\f]*/.source;
    const cssString = /(?:"(?:\\(?:\r\n|[\s\S])|[^"\\\r\n\f])*"|'(?:\\(?:\r\n|[\s\S])|[^'\\\r\n\f])*')/.source;
    // eslint-disable-next-line no-control-regex -- Unquoted CSS URLs exclude ASCII control characters.
    const unquotedUrl = /(?:\\[^\r\n\f]|[^"'()\\\x00-\x20\x7f])+/.source;
    const cssUrl = `url\\(${cssWhitespace}(?:(?:${cssString}|${unquotedUrl})${cssWhitespace})?\\)`;
    const imageDivider = new RegExp(
        `^${cssUrl}(?:${cssWhitespace}(?:${cssString}|${cssUrl}))*(?:${cssWhitespace}/(?:${cssWhitespace}${cssString})+)?$`,
        'i'
    );

    function quoteDividerText(value: string): string {
        // Existing CSS escapes (e.g. \203A or \') keep their rendering.
        const escaped = value.replace(/\\(?:[\da-f]{1,6}(?:\r\n|[ \t\r\n\f])?|\r\n|[\s\S])?|['\n\r\f]/gi, (match) => {
            switch (match) {
                case '\\':
                    return '\\\\';
                case "'":
                    return "\\'";
                case '\n':
                    return '\\a ';
                case '\r':
                    return '\\d ';
                case '\f':
                    return '\\c ';
                default:
                    return match;
            }
        });
        return `'${escaped}'`;
    }

    let classes = $derived(uniqueClsx('breadcrumb', classValues));
    let styles: string | undefined = $derived.by(() => {
        if (divider == null) {
            return style || undefined;
        }

        const imageValue = divider.trim().replace(/;$/, '').trimEnd();
        let dividerValue = imageValue;
        if (!imageDivider.test(imageValue)) {
            // Older docs published this percent-encoded SVG shape without CSS URL quotes.
            const legacySvg = /^url\((data:image\/svg\+xml,%3csvg(?:[ \t]|%20|%3e)[^\r\n\f]*%3c(?:\/|%2f)svg%3e)\)$/i.exec(imageValue)?.[1];
            dividerValue = legacySvg ? `url("${legacySvg.replace(/[\\"]/g, '\\$&')}")` : quoteDividerText(divider);
        }
        return [`--bs-breadcrumb-divider: ${dividerValue}`, style ?? ''].join(';');
    });
</script>

<nav aria-label={ariaLabel} style={styles}>
    <ol bind:this={elementRef} class={classes} {id} {...restOfProps}>
        {@render children?.()}
    </ol>
</nav>
