<script lang="ts">
    import BreadcrumbRoot from '../breadcrumb.svelte';
    import BreadcrumbItem from '../breadcrumb-item.svelte';

    let { firstActive = true, secondActive = false, firstId = 'first' } = $props();
</script>

<BreadcrumbRoot>
    <BreadcrumbItem id={firstId} href="/first" isActive={firstActive} anchorProps={{ title: 'First link' }}>First</BreadcrumbItem>
    <BreadcrumbItem id="second" href="/second" isActive={secondActive}>Second</BreadcrumbItem>
</BreadcrumbRoot>
