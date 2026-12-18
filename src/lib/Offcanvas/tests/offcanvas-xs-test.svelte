<script lang="ts">
    import { Offcanvas } from '$lib/index.js';

    let {
        showOnBreakpoint,
        renderResponsiveContent,
        isShown = false
    }: Pick<Offcanvas.RootProps, 'showOnBreakpoint' | 'renderResponsiveContent' | 'isShown'> = $props();
</script>

<Offcanvas.Root {showOnBreakpoint} {renderResponsiveContent} {isShown} data-testid="xs-panel">
    <Offcanvas.Header isDismissible><Offcanvas.Title>Panel</Offcanvas.Title></Offcanvas.Header>
    <Offcanvas.Body>Panel content</Offcanvas.Body>
</Offcanvas.Root>
