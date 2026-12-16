import type { BootstrapLayout, DefaultGridBreakpoint, Offcanvas } from '@winkintel/bootstrap-svelte';

declare module '@winkintel/bootstrap-svelte' {
    interface TypeOverrides {
        gridBreakpoints: DefaultGridBreakpoint;
    }
}

const layout: BootstrapLayout = { gridBreakpoints: { sm: 0, xs: 480, md: 768, lg: 992, xl: 1200, xxl: 1400 } };
const panel: Offcanvas.RootProps = { showOnBreakpoint: 'xs' };
