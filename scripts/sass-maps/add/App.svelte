<script lang="ts">
    import {
        Alert,
        Badge,
        Button,
        ButtonCheck,
        Col,
        Container,
        Dropdown,
        ListGroup,
        Modal,
        Nav,
        Navbar,
        Offcanvas,
        Placeholder,
        ProgressBar,
        Row,
        Spinner,
        Table,
        setBootstrapLayout
    } from '@winkintel/bootstrap-svelte';
    import type { Spacer } from '@winkintel/bootstrap-svelte';

    setBootstrapLayout(() => ({ gridColumns: 16, gridBreakpoints: { xs: 0, sm: 576, md: 768, lg: 992, xl: 1200, xxl: 1400, '3xl': 1600 } }));
    const padding: `p-${Spacer}` = 'p-8';
</script>

<Button colorVariant="brand" />
<Button href="/" colorVariant="outline-brand" />
<Button type="submit" value="Submit" colorVariant="primary" />
<ButtonCheck colorVariant="outline-brand" />
<Dropdown.Root><Dropdown.Toggle colorVariant="brand" /></Dropdown.Root>
<Badge colorVariant="text-bg-brand" />
<Alert colorVariant="brand" />
<Spinner colorVariant="brand" />
<Placeholder.Item colorVariant="brand" />
<ProgressBar backgroundColorVariant="brand" />
<ListGroup.Root horizontalOnBreakpoint="3xl"><ListGroup.Item colorVariant="brand" /></ListGroup.Root>
<Container breakpoint="3xl" class={padding}>
    <Row cols={{ '3xl': 6, xs: 1 }}>
        <Col sizing={{ '3xl': 16, xs: '*' }} offset={{ '3xl': 15 }} order={{ '3xl': 5 }} />
        <Col sizing={16} offset={15} />
    </Row>
</Container>
<Navbar.Root expandOnBreakpoint="3xl" colorVariant="brand" />
<Offcanvas.Root showOnBreakpoint="3xl" isShown />
<Nav.Root verticalBreakpoint="3xl" />
<Table.Root isBordered borderColorVariant="border-brand" isResponsive responsiveProps={{ breakpoint: '3xl' }} />
<Modal.Dialog fullscreenOnBreakpoint="3xl" />
