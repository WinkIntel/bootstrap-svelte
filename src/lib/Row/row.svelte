<!--
@component
## Row
A component that implements Bootstrap's grid row functionality.

@example
```svelte
<Row>
    <Col>Content</Col>
</Row>
```

#### With column count
```svelte
<Row cols={3}>
    <Col>Content</Col>
    <Col>Content</Col>
    <Col>Content</Col>
</Row>
```

#### With responsive column count
```svelte
<Row cols={{ xs: 1, sm: 2, md: 3 }}>
    <Col>Content</Col>
    <Col>Content</Col>
    <Col>Content</Col>
</Row>
```

#### With auto column count
```svelte
<Row cols="auto">
    <Col>Content</Col>
    <Col>Content</Col>
</Row>
```

### Props
- `class` (string): Optional. Additional CSS classes.
- `cols` (RowColsMap | OneToSix | 'auto'): Optional. Define the number of equal-width columns in the row. Can be a number between 1 and 6, 'auto', or a breakpoint map.
- `elementRef` (HTMLElement): Optional. Reference to the row DOM element.
-->
<script lang="ts">
    import { gridClasses } from '$lib/common/grid.js';
    import { getLayout } from '$lib/common/layout.svelte.js';
    import { uniqueClsx } from '$lib/common/css.js';
    import type { RowRootProps } from './types.js';

    let { children, class: classValues, cols, elementRef = $bindable(null), ...restOfProps }: RowRootProps = $props();

    const layout = getLayout();
    const colsClasses = $derived(gridClasses('row-cols', cols, layout()));

    let classes: string = $derived(uniqueClsx('row', ...colsClasses, classValues));
</script>

<div bind:this={elementRef} class={classes} {...restOfProps}>
    {@render children?.()}
</div>
