<!--
@component
## Modal.Dialog
Dialog component that wraps the modal content.

@example
```svelte
<Modal.Dialog>
    <Modal.Content>...</Modal.Content>
</Modal.Dialog>
```

#### Different sizes
```svelte
<Modal.Dialog size="sm">...</Modal.Dialog>
<Modal.Dialog size="lg">...</Modal.Dialog>
<Modal.Dialog size="xl">...</Modal.Dialog>
<Modal.Dialog size="xxl">...</Modal.Dialog>
```

#### Scrollable
```svelte
<Modal.Dialog isScrollable={true}>...</Modal.Dialog>
```

#### Vertically centered
```svelte
<Modal.Dialog isVerticallyCentered={true}>...</Modal.Dialog>
```

#### Fullscreen
A breakpoint applies below its minimum width. The zero key (`xs` by default) adds no fullscreen class.
This prop reserves `always` for all widths, so it cannot target a custom breakpoint named `always`.
```svelte
<Modal.Dialog fullscreenOnBreakpoint="always">...</Modal.Dialog>
<Modal.Dialog fullscreenOnBreakpoint="sm">...</Modal.Dialog>
<Modal.Dialog fullscreenOnBreakpoint="md">...</Modal.Dialog>
<Modal.Dialog fullscreenOnBreakpoint="lg">...</Modal.Dialog>
<Modal.Dialog fullscreenOnBreakpoint="xl">...</Modal.Dialog>
<Modal.Dialog fullscreenOnBreakpoint="xxl">...</Modal.Dialog>
```

### Props
- `children` (slot): Content to display inside the dialog.
- `class` (string): Optional. Additional CSS classes.
- `elementRef` (HTMLElement): Optional. Reference to the dialog DOM element.
- `fullscreenOnBreakpoint` ('always' | BaseBreakpoint): Optional. Fullscreen at all widths for 'always', below a positive minimum, or unchanged for the zero key ('xs' by default).
- `id` (string): Optional. ID for the dialog element.
- `isScrollable` (boolean): Optional. Makes the modal body scrollable.
- `isVerticallyCentered` (boolean): Optional. Centers the modal vertically.
- `size` (string): Optional. Size of the modal ('sm', 'lg', 'xl', 'xxl'). XXL styling requires Bootstrap 5.3.9 or later in the 5.x series. Earlier 5.3 versions use the default dialog width.
-->
<script lang="ts">
    import { getLayout } from '$lib/common/layout.svelte.js';
    import { uniqueClsx } from '$lib/common/css.js';
    import type { Modal } from './index.js';

    // Generate a unique ID for the modal dialog element, in case one is not provided...
    const uid: string = $props.id();

    let {
        children,
        class: classValues,
        elementRef = $bindable(null),
        fullscreenOnBreakpoint,
        id = `modal-dialog-${uid}`,
        isScrollable = false,
        isVerticallyCentered = false,
        size,
        ...restOfProps
    }: Modal.DialogProps = $props();
    const layout = getLayout();

    let classes: string = $derived(
        uniqueClsx(
            'modal-dialog',
            {
                [`modal-${size}`]: !!size,
                'modal-dialog-scrollable': isScrollable,
                'modal-dialog-centered': isVerticallyCentered,
                'modal-fullscreen': fullscreenOnBreakpoint === 'always',
                [`modal-fullscreen-${fullscreenOnBreakpoint}-down`]:
                    fullscreenOnBreakpoint && fullscreenOnBreakpoint !== 'always' && fullscreenOnBreakpoint !== layout().zero
            },
            classValues
        )
    );
</script>

<div bind:this={elementRef} class={classes} {id} {...restOfProps}>
    {@render children?.()}
</div>
