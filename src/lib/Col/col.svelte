<!--
@component
## Col
A component that implements Bootstrap's grid column functionality.

@example
```svelte
<Row>
    <Col>Content</Col>
</Row>
```

#### With responsive sizing
```svelte
<Row>
    <Col sizing={{ xs: 12, sm: 6, md: 4 }}>Content</Col>
</Row>
```

#### With breakpoint-only sizing (using asterisk)
```svelte
<Row>
    <Col sizing={{ sm: '*', md: '*' }}>Content</Col>
</Row>
```

#### With simple numeric sizing
```svelte
<Row>
    <Col sizing={6}>Content</Col>
</Row>
```

#### With column offsets
```svelte
<Row>
    <Col offset={2}>Offset by 2</Col>
    <Col offset={{ md: 3, lg: 4 }}>Responsive offset</Col>
</Row>
```

#### With column ordering
```svelte
<Row>
    <Col order="first">First in order</Col>
    <Col order={2}>Second in order</Col>
    <Col order={{ xs: 'last', lg: 3 }}>Responsive order</Col>
</Row>
```

### Props
- `class` (string): Optional. Additional CSS classes.
- `elementRef` (HTMLElement): Optional. Reference to the column DOM element.
- `offset` (ColOffsetMap | ZeroToEleven): Optional. Column offset configuration. Can be a number between 0-11 by default or a breakpoint map.
- `order` (ColOrderMap | ColOrderValue): Optional. Column order configuration. Can be a number between 0-5, 'first', 'last', or a breakpoint map.
- `sizing` (ColSizingMap | OneToTwelve | 'auto'): Optional. Grid sizing configuration. Can be a number between 1-12 by default, 'auto', or a breakpoint map. When using a breakpoint map, you can use '*' to generate a breakpoint-only class (e.g., `col-sm` instead of `col-sm-*`).
-->
<script lang="ts">
    import { gridClasses } from '$lib/common/grid.js';
    import { getLayout } from '$lib/common/layout.svelte.js';
    import { uniqueClsx } from '$lib/common/css.js';
    import type { ColRootProps } from './types.js';

    let { children, class: classValues, elementRef = $bindable(null), offset, order, sizing, ...restOfProps }: ColRootProps = $props();

    const layout = getLayout();
    const sizingClasses = $derived(gridClasses('col', sizing, layout()));
    const offsetClasses = $derived(gridClasses('offset', offset, layout()));
    const orderClasses = $derived(gridClasses('order', order, layout()));

    let classes: string = $derived(uniqueClsx({ col: sizingClasses.length === 0 }, ...sizingClasses, ...offsetClasses, ...orderClasses, classValues));
</script>

<div bind:this={elementRef} class={classes} {...restOfProps}>
    {@render children?.()}
</div>
