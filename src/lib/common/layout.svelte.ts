import { Context } from './context.js';
import type { BaseBreakpoint, DefaultGridBreakpoint, GridColumns } from './types.js';

export type BootstrapLayout = {
    /** Complete $grid-breakpoints map, in pixels. The key with a minimum of zero has no class infix. */
    gridBreakpoints?: [BaseBreakpoint] extends [never] ? never : Readonly<Record<BaseBreakpoint, number>>;
    /** The same positive count as $grid-columns. */
    gridColumns?: GridColumns;
};

const defaults = { xs: 0, sm: 576, md: 768, lg: 992, xl: 1200, xxl: 1400 } satisfies Record<DefaultGridBreakpoint, number>;

export type ResolvedLayout = {
    columns: number;
    zero: string;
    minima: ReadonlyMap<string, number>;
};

function resolveLayout(options: BootstrapLayout): ResolvedLayout {
    const columns = Object.hasOwn(options, 'gridColumns') && options.gridColumns !== undefined ? options.gridColumns : 12;
    if (!Number.isInteger(columns) || columns < 1 || columns > 64) {
        throw new RangeError('gridColumns must be an integer from 1 through 64');
    }

    const widths = Object.hasOwn(options, 'gridBreakpoints') && options.gridBreakpoints !== undefined ? options.gridBreakpoints : defaults;
    const entries = widths && typeof widths === 'object' && !Array.isArray(widths) ? Object.entries(widths) : [];
    const zero = entries.find(([, width]) => width === 0)?.[0];
    if (
        !zero ||
        entries.some(([key, width]) => !/^[\w-]+$/.test(key) || !Number.isFinite(width) || width < 0) ||
        new Set(entries.map(([, width]) => width)).size !== entries.length
    ) {
        throw new RangeError('gridBreakpoints requires class names and unique nonnegative pixel widths starting at zero');
    }

    const minima = new Map(entries);
    return { columns, zero, minima };
}

const stock = resolveLayout({});
const context = new Context<() => ResolvedLayout>('bootstrap-layout');

/** Call during component initialization to configure descendants, including during SSR. */
export function setBootstrapLayout(read: () => BootstrapLayout): void {
    const layout = $derived(resolveLayout(read()));
    context.set(() => layout);
}

export function getLayout(): () => ResolvedLayout {
    return context.getOr(() => stock);
}
