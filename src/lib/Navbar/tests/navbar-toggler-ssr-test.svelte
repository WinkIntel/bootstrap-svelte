<script lang="ts">
    import { Navbar } from '$lib/Navbar/index.js';
    import { Offcanvas } from '$lib/Offcanvas/index.js';

    let { renderResponsiveContent }: { renderResponsiveContent?: boolean } = $props();
</script>

<div id="consumer-collapse"></div>
<Navbar.Root>
    <Navbar.Toggler aria-controls="consumer-collapse">Menu</Navbar.Toggler>
    <Navbar.Collapse id="generated-collapse">Content</Navbar.Collapse>
</Navbar.Root>

<Navbar.Root expandOnBreakpoint="lg">
    <Offcanvas.Root id="responsive-offcanvas" {renderResponsiveContent}>Panel</Offcanvas.Root>
    <Navbar.Toggler id="offcanvas-toggler">Offcanvas menu</Navbar.Toggler>
</Navbar.Root>

<Navbar.Root id="default-navbar">
    <Navbar.Toggler>Default menu</Navbar.Toggler>
    <Navbar.Collapse>Default content</Navbar.Collapse>
</Navbar.Root>

<Navbar.Root id="no-collapse-navbar">
    <Navbar.Toggler id="no-collapse-toggler">No collapse</Navbar.Toggler>
</Navbar.Root>

<Navbar.Root id="custom-collapse-navbar">
    <Navbar.Toggler id="custom-collapse-toggler">Custom collapse</Navbar.Toggler>
    <Navbar.Collapse id="custom-collapse">Custom content</Navbar.Collapse>
</Navbar.Root>
