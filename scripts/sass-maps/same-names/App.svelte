<script lang="ts">
    import { Modal, Navbar, Offcanvas, setBootstrapLayout } from '@winkintel/bootstrap-svelte';

    setBootstrapLayout(() => ({ gridBreakpoints: { sm: 0, xs: 480, md: 768, lg: 992, xl: 1200, xxl: 1400 } }));
</script>

<Navbar.Root expandOnBreakpoint="xs" />
<Navbar.Root expandOnBreakpoint="sm" />
<Offcanvas.Root showOnBreakpoint="xs" isShown />
<Modal.Dialog id="zero" fullscreenOnBreakpoint="sm" />
