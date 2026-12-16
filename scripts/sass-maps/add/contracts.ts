import type { ComponentProps } from 'svelte';
import type {
    DefaultThemeColor,
    TextColorVariant,
    BackgroundColorVariant,
    DefaultGridBreakpoint,
    DefaultSpacer,
    ColRootProps,
    ButtonRootProps,
    Spacer,
    BaseBreakpoint,
    BootstrapLayout,
    Offcanvas,
    Table,
    BadgeRootProps,
    TextEmphasisColorVariant
} from '@winkintel/bootstrap-svelte';

declare module '@winkintel/bootstrap-svelte' {
    interface TypeOverrides {
        themeColors: DefaultThemeColor | 'brand';
        gridBreakpoints: DefaultGridBreakpoint | '3xl';
        spacers: DefaultSpacer | 8;
        gridColumns: 16;
    }
}

const text: TextColorVariant = 'text-brand';
const bg: BackgroundColorVariant = 'bg-brand';
// @ts-expect-error Extra spacers do not create order utilities.
const badOrder: ColRootProps = { order: { '3xl': 8 } };
// @ts-expect-error Column count is inclusive.
const tooBig: ColRootProps = { sizing: 17 };
// @ts-expect-error Offsets stop one earlier.
const badOffset: ColRootProps = { offset: { md: 16 } };
// @ts-expect-error No implicit spacer range.
const badSpacer: Spacer = 7;
// @ts-expect-error Spelling still matters.
const badColor: ButtonRootProps = { colorVariant: 'outline-brnad' };
// @ts-expect-error Link is a sentinel.
const badOutline: ButtonRootProps = { colorVariant: 'outline-link' };
// @ts-expect-error No arbitrary breakpoint strings.
const badKey: BaseBreakpoint = '3xxl';
// @ts-expect-error Layout requires all configured minima.
const incomplete: BootstrapLayout = { gridBreakpoints: { '3xl': 1600 } };
// @ts-expect-error $table-variants is independent.
const badTable: Table.RootProps = { colorVariant: 'brand' };
// @ts-expect-error Subtle utility maps are independent.
const badBadge: BadgeRootProps = { colorVariant: 'bg-brand-subtle' };
// @ts-expect-error Emphasis utilities are independent.
const badText: TextEmphasisColorVariant = 'text-brand-emphasis';
// @ts-expect-error The zero breakpoint has no responsive Offcanvas class.
const zeroPanel: ComponentProps<typeof Offcanvas.Root> = { showOnBreakpoint: 'xs' };
