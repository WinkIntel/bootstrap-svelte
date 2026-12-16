import type {
    TypeOverrides,
    BaseColorVariant,
    BaseBreakpoint,
    ZeroToFive,
    OneToTwelve,
    ZeroToEleven,
    ButtonColorVariant,
    ColSizingMap,
    Offcanvas
} from '@winkintel/bootstrap-svelte';
type Equal<A, B> = [A, B] extends [B, A] ? true : false;
type Assert<T extends true> = T;
type Stock = 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'light' | 'dark';
type Contracts = [
    Assert<Equal<keyof TypeOverrides, never>>,
    Assert<Equal<BaseColorVariant, Stock>>,
    Assert<Equal<ButtonColorVariant, Stock | `outline-${Stock}` | 'link'>>,
    Assert<Equal<BaseBreakpoint, 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl'>>,
    Assert<Equal<keyof ColSizingMap, BaseBreakpoint>>,
    Assert<Equal<Offcanvas.RootProps['showOnBreakpoint'], Exclude<BaseBreakpoint, 'xs'> | undefined>>,
    Assert<Equal<ZeroToFive, 0 | 1 | 2 | 3 | 4 | 5>>,
    Assert<Equal<OneToTwelve, 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12>>,
    Assert<Equal<ZeroToEleven, 0 | Exclude<OneToTwelve, 12>>>
];

// @ts-expect-error Stock xs has a zero minimum and no responsive Offcanvas class.
const panel: Offcanvas.RootProps = { showOnBreakpoint: 'xs' };
