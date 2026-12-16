import type { ComponentProps } from 'svelte';
import type {
    AlertRootProps,
    BadgeRootProps,
    ButtonCheckRootProps,
    ButtonRootProps,
    Dropdown,
    ColRootProps,
    RowRootProps,
    ContainerRootProps,
    BackgroundColorVariant,
    BorderColorVariant,
    TextColorVariant,
    TextEmphasisColorVariant,
    Spacer,
    ZeroToFive,
    Modal,
    Offcanvas
} from '@winkintel/bootstrap-svelte';

declare module '@winkintel/bootstrap-svelte' {
    interface TypeOverrides {
        themeColors: 'ocean' | 'dark';
        gridBreakpoints: 'phone' | 'xs' | 'wide';
        zeroBreakpoint: 'phone';
        spacers: 2 | 'roomy';
        gridColumns: 8;
    }
}

const subtle: BorderColorVariant = 'border-primary-subtle';
const emphasis: TextEmphasisColorVariant = 'text-primary-emphasis';
const body: BackgroundColorVariant = 'bg-body-secondary';
const muted: TextColorVariant = 'text-muted';
const preset: Modal.DialogProps = { size: 'xxl', fullscreenOnBreakpoint: 'always' };
// @ts-expect-error Removed color
const btn: ButtonRootProps = { colorVariant: 'primary' };
// @ts-expect-error Removed outline
const toggle: Dropdown.ToggleProps = { colorVariant: 'outline-primary' };
// @ts-expect-error Removed outline
const check: ButtonCheckRootProps = { colorVariant: 'outline-primary' };
// @ts-expect-error Removed alert
const alert: AlertRootProps = { colorVariant: 'light' };
// @ts-expect-error Removed badge
const badge: BadgeRootProps = { colorVariant: 'text-bg-secondary' };
// @ts-expect-error Removed utility
const border: BorderColorVariant = 'border-primary';
// @ts-expect-error Removed breakpoint
const container: ContainerRootProps = { breakpoint: 'xxl' };
// @ts-expect-error Offcanvas accepts only keys from the replacement map.
const panel: Offcanvas.RootProps = { showOnBreakpoint: 'md' };
// @ts-expect-error Removed map key
const row: RowRootProps = { cols: { phone: 2, md: 1 } };
// @ts-expect-error Typo
const col: ColRootProps = { order: { wid: 0 } };
// @ts-expect-error Smaller grid
const size: ColRootProps = { sizing: 9 };
// @ts-expect-error Offsets stop before the column count
const offset: ColRootProps = { offset: 8 };
// @ts-expect-error Removed spacer
const space: Spacer = 5;
const order: ZeroToFive = 3;
const ordered: ColRootProps = { order };
// @ts-expect-error Spacer names are not numeric order values.
const badOrder: ZeroToFive = 'roomy';
// @ts-expect-error The zero breakpoint has no responsive Offcanvas class.
export const zeroPanel: ComponentProps<typeof Offcanvas.Root> = { showOnBreakpoint: 'phone' };
