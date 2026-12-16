import type { BootstrapLayout, Offcanvas } from '@winkintel/bootstrap-svelte';

declare module '@winkintel/bootstrap-svelte' {
    interface TypeOverrides {
        gridBreakpoints: 'phone' | 'wide' | 'desktop';
        zeroBreakpoint: 'phone' | 'wide';
    }
}

type AssertNever<T extends never> = T;
type Invalid = AssertNever<NonNullable<Offcanvas.RootProps['showOnBreakpoint']>>;
const layout: BootstrapLayout = { gridBreakpoints: { phone: 0, wide: 940, desktop: 1200 } };
