<script lang="ts">
    import BreadcrumbRoot from '../breadcrumb.svelte';
    import BreadcrumbItem from '../breadcrumb-item.svelte';

    let {
        firstActive = true,
        secondActive = false,
        showFirst = true,
        showSecond = true,
        firstId = 'first',
        firstHref
    } = $props<{ firstActive?: boolean; secondActive?: boolean; showFirst?: boolean; showSecond?: boolean; firstId?: string; firstHref?: string }>();
</script>

<BreadcrumbRoot>
    {#if showFirst}
        <BreadcrumbItem id={firstId} href={firstHref} isActive={firstActive} anchorProps={{ title: 'First link' }}>First</BreadcrumbItem>
    {/if}
    {#if showSecond}
        <BreadcrumbItem id="second" href="/second" isActive={secondActive}>Second</BreadcrumbItem>
    {/if}
</BreadcrumbRoot>
