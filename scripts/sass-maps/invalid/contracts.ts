import type { BaseColorVariant, BaseBreakpoint, ColSizingMap, Spacer, GridColumns, OneToTwelve, ZeroToEleven } from '@winkintel/bootstrap-svelte';

declare module '@winkintel/bootstrap-svelte' {
    interface TypeOverrides {
        themeColors: string;
        gridBreakpoints: { wide: number };
        spacers: number;
        gridColumns: 8 | 16;
    }
}

type AssertNever<T extends never> = T;
type Contracts = AssertNever<BaseColorVariant | BaseBreakpoint | ColSizingMap | Spacer | GridColumns | OneToTwelve | ZeroToEleven>;
