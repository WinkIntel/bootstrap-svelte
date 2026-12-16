<script lang="ts">
    import { Col, setBootstrapLayout, type BootstrapLayout } from '$lib/index.js';

    let { read, show = false }: { read: () => unknown; show?: boolean } = $props();
    setBootstrapLayout(() => read() as BootstrapLayout);
</script>

{#if show}
    <Col sizing={16 as never} />
    <Col sizing={{ wide: 8 } as never} />
{/if}
