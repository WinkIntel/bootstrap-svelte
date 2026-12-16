import { render } from 'svelte/server';
import { expect, it } from 'vitest';
import LayoutProvider from './layout-provider.svelte';

it('validates during server initialization even without descendants', () => {
    expect(() => render(LayoutProvider, { props: { read: () => null } }).body).toThrow(RangeError);
});

it('shares a single layout read across server-rendered columns', () => {
    let reads = 0;
    const read = () => {
        reads++;
        return { gridColumns: 16, gridBreakpoints: { phone: 0, wide: 940 } };
    };
    const { body } = render(LayoutProvider, { props: { read, show: true } });
    expect(body).toContain('class="col-16"');
    expect(body).toContain('class="col-wide-8"');
    expect(reads).toBe(1);
});
