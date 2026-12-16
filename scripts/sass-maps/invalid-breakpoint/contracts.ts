import type { BaseBreakpoint, BaseColorVariant, ColSizingMap, DefaultGridBreakpoint, Spacer } from '@winkintel/bootstrap-svelte';

declare module '@winkintel/bootstrap-svelte' {
    interface TypeOverrides {
        gridBreakpoints: DefaultGridBreakpoint | 'x.l';
        themeColors: 'ocean.blue';
        spacers: '1.5';
    }
}

type AssertNever<T extends never> = T;
type Invalid = AssertNever<BaseBreakpoint | ColSizingMap>;
// The layout key restriction does not apply to colors or spacers.
const color: BaseColorVariant = 'ocean.blue';
const spacer: Spacer = '1.5';
