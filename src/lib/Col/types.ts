import type { AutoOrAsterisk, BreakpointMap, ColOrderValue, DivElement, GridOffset, GridSize } from '$lib/common/types.js';

export type ColSizingMap = BreakpointMap<GridSize | AutoOrAsterisk>;
export type ColOffsetMap = BreakpointMap<GridOffset>;
export type ColOrderMap = BreakpointMap<ColOrderValue>;

export type ColRootProps = DivElement & {
    sizing?: ColSizingMap | GridSize | 'auto';
    offset?: ColOffsetMap | GridOffset;
    order?: ColOrderMap | ColOrderValue;
};
