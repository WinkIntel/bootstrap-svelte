import type {
    BaseColorVariant,
    BaseBreakpoint,
    DefaultThemeColor,
    DefaultGridBreakpoint,
    DefaultSpacer,
    DefaultGridColumns,
    GridColumns,
    Offcanvas,
    Spacer
} from '@winkintel/bootstrap-svelte';

declare module '@winkintel/bootstrap-svelte' {
    interface TypeOverrides {
        themeColors: Exclude<DefaultThemeColor, 'light'> | 'brand';
    }
}

type Equal<A, B> = [A, B] extends [B, A] ? true : false;
type Assert<T extends true> = T;
type Contracts = [
    Assert<Equal<BaseColorVariant, Exclude<DefaultThemeColor, 'light'> | 'brand'>>,
    Assert<Equal<BaseBreakpoint, DefaultGridBreakpoint>>,
    Assert<Equal<Offcanvas.RootProps['showOnBreakpoint'], Exclude<DefaultGridBreakpoint, 'xs'> | undefined>>,
    Assert<Equal<Spacer, DefaultSpacer>>,
    Assert<Equal<GridColumns, DefaultGridColumns>>
];
