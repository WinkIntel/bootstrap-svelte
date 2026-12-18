<script lang="ts">
    import { Col, Modal, Nav, Navbar, Offcanvas, Row, setBootstrapLayout, type BootstrapLayout, type BaseBreakpoint } from '$lib/index.js';

    // Simulate JS callers. The packed fixtures cover the augmented TypeScript contract.
    let { layout, renderResponsiveContent }: { layout: unknown; renderResponsiveContent?: boolean } = $props();
    setBootstrapLayout(() => layout as BootstrapLayout);
    const wide = 'wide' as BaseBreakpoint;
    const phone = 'phone' as BaseBreakpoint;
</script>

<Navbar.Root expandOnBreakpoint={wide}>
    <Navbar.Toggler />
    <Offcanvas.Root {renderResponsiveContent} data-testid="inherited" />
</Navbar.Root>
<Offcanvas.Root {renderResponsiveContent} showOnBreakpoint={'wide' as Offcanvas.RootProps['showOnBreakpoint']} data-testid="explicit" />
<Nav.Root role="tablist" verticalBreakpoint={phone} />
<Row cols={{ [wide]: 6, [phone]: 2, toString: 2 } as never}>
    <Col sizing={{ [wide]: 16, [phone]: 8, unknown: 1 } as never} offset={{ [wide]: 15 }} order={{ [phone]: 5, [wide]: 6 }} />
</Row>
<Modal.Dialog fullscreenOnBreakpoint={phone} data-testid="phone-dialog" />
<Modal.Dialog fullscreenOnBreakpoint={wide} data-testid="wide-dialog" />
