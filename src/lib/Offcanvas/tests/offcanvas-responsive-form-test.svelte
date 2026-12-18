<script lang="ts">
    import { Offcanvas } from '$lib/index.js';

    let props: Pick<Offcanvas.RootProps, 'renderResponsiveContent'> = $props();
    let shown = $state(false);
</script>

<form onsubmit={(event) => event.preventDefault()}>
    <input name="visible" required value="ready" />
    <button type="button" onclick={() => (shown = true)}>Open</button>
    <Offcanvas.Root {...props} showOnBreakpoint="lg" isShown={shown} onHide={() => (shown = false)}>
        <Offcanvas.Header isDismissible><Offcanvas.Title>Details</Offcanvas.Title></Offcanvas.Header>
        <Offcanvas.Body><input name="drawerField" required /></Offcanvas.Body>
    </Offcanvas.Root>
</form>
