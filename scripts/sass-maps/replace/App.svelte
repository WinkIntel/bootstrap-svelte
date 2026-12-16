<script lang="ts">
    import {
        Alert,
        Badge,
        Button,
        Col,
        Container,
        ListGroup,
        Modal,
        Nav,
        Navbar,
        Offcanvas,
        Row,
        Table,
        setBootstrapLayout,
        type Spacer
    } from '@winkintel/bootstrap-svelte';

    // Exercise the runtime fallback for JS callers with the rejected zero key.
    import { zeroPanel } from './contracts.js';

    setBootstrapLayout(() => ({ gridColumns: 8, gridBreakpoints: { wide: 940, phone: 0, xs: 480 } }));
    const gap: `gap-${Spacer}` = 'gap-roomy';
</script>

<Button colorVariant="outline-ocean" />
<Button colorVariant="link" />
<Alert colorVariant="ocean" />
<Badge colorVariant="bg-primary-subtle" />
<Badge colorVariant="none" />
<Container breakpoint="phone" class={gap}>
    <Row cols={{ wide: 6, phone: 'auto' }}>
        <Col sizing={{ wide: '*', phone: 8 }} offset={{ phone: 7, wide: 0 }} order={{ wide: 'last', phone: 5 }} />
    </Row>
</Container>
<ListGroup.Root horizontalOnBreakpoint="phone"><ListGroup.Item colorVariant="ocean" /></ListGroup.Root>
<Nav.Root verticalBreakpoint="phone" role="tablist" />
<Navbar.Root expandOnBreakpoint="phone" />
<Offcanvas.Root showOnBreakpoint="xs" isShown />
<Offcanvas.Root {...zeroPanel} isShown />
<Table.Root colorVariant="primary" isResponsive responsiveProps={{ breakpoint: 'phone' }} />
<Modal.Dialog id="zero" fullscreenOnBreakpoint="phone" />
<Modal.Dialog fullscreenOnBreakpoint="wide" />
<Modal.Dialog fullscreenOnBreakpoint="always" />
