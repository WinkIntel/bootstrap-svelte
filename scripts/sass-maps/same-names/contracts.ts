import type { ComponentProps } from 'svelte';
import type { Offcanvas } from '@winkintel/bootstrap-svelte';

declare module '@winkintel/bootstrap-svelte' {
    interface TypeOverrides {
        zeroBreakpoint: 'sm';
    }
}

const panel: Offcanvas.RootProps = { showOnBreakpoint: 'xs' };
// @ts-expect-error The zero breakpoint has no responsive Offcanvas class.
const zeroPanel: ComponentProps<typeof Offcanvas.Root> = { showOnBreakpoint: 'sm' };
