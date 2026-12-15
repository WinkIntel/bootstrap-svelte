<script lang="ts">
    import { Dropdown } from '../index.js';
    let {
        direction,
        display = 'dynamic',
        offset = [0, 2],
        inNavbar = false
    }: {
        direction?: Dropdown.RootProps['direction'];
        display?: Dropdown.RootProps['display'];
        offset?: Dropdown.MenuProps['offset'];
        inNavbar?: boolean;
    } = $props();
</script>

<div class:navbar-nav={inNavbar}>
    <Dropdown.Root {direction} {display}>
        <Dropdown.Toggle data-testid="toggle">Toggle</Dropdown.Toggle>
        <Dropdown.Menu {offset} data-testid="menu"><Dropdown.Item>Item</Dropdown.Item></Dropdown.Menu>
    </Dropdown.Root>
</div>
