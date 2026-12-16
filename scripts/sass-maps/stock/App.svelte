<script lang="ts">
    import { Button, Col, Row, Modal, Badge, Alert } from '@winkintel/bootstrap-svelte';
</script>

<Button colorVariant="primary" />
<Button colorVariant="outline-dark" />
<Button colorVariant="link" />
<Alert />
<Badge />
<Row cols={{ xxl: 6 }} class="p-5"><Col sizing={12} offset={11} order={5} /></Row>
<Modal.Dialog id="zero" fullscreenOnBreakpoint="xs" />
<Modal.Dialog fullscreenOnBreakpoint="sm" />
<Modal.Dialog fullscreenOnBreakpoint="always" />
