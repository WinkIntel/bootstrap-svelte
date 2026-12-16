import type { BreakpointMap, DivElement, OneToSix } from '$lib/common/types.js';

export type RowColsValue = OneToSix | 'auto';

export type RowColsMap = BreakpointMap<RowColsValue>;

export type RowRootProps = DivElement & {
    cols?: RowColsMap | RowColsValue;
};
