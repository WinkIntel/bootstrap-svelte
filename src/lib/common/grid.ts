import type { ResolvedLayout } from './layout.svelte.js';

/** Keep map keys and values guarded for JS consumers as well as typed props. */
export function gridClasses(prefix: 'col' | 'offset' | 'order' | 'row-cols', prop: unknown, layout: ResolvedLayout): string[] {
    function valid(value: unknown): boolean {
        const inRange = (min: number, max: number) => typeof value === 'number' && Number.isInteger(value) && value >= min && value <= max;
        switch (prefix) {
            case 'col':
                return value === 'auto' || inRange(1, layout.columns);
            case 'offset':
                return inRange(0, layout.columns - 1);
            case 'order':
                return value === 'first' || value === 'last' || inRange(0, 5);
            case 'row-cols':
                return value === 'auto' || inRange(1, 6);
        }
    }

    if (valid(prop)) return [`${prefix}-${prop}`];
    if (!prop || typeof prop !== 'object' || Array.isArray(prop)) return [];
    return Object.entries(prop).flatMap(([name, value]) => {
        if (!layout.minima.has(name)) return [];
        const base = name === layout.zero ? prefix : `${prefix}-${name}`;
        if (prefix === 'col' && value === '*') return [base];
        return valid(value) ? [`${base}-${value}`] : [];
    });
}
