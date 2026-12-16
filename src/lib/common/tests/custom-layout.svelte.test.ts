import { render, screen, waitFor } from '@testing-library/svelte';
import { describe, expect, it } from 'vitest';
import { mockMatchMedia } from './mock-match-media.js';
import CustomLayout from './custom-layout.svelte';
import { Col } from '$lib/index.js';

describe('custom Bootstrap layout', () => {
    it('updates numeric guards, zero infixes and both responsive modes without leaking into other trees', async () => {
        const viewport = mockMatchMedia(900);
        const layout = { gridColumns: 16, gridBreakpoints: { wide: 940, phone: 0 } };
        const { container, rerender, unmount } = render(CustomLayout, { layout });
        expect(container.querySelector('.row')?.className).toBe('row row-cols-wide-6 row-cols-2');
        expect(container.querySelector('.row > div')?.className).toBe('col-wide-16 col-8 offset-wide-15 order-5');
        expect(screen.getByRole('tablist')).toHaveAttribute('aria-orientation', 'vertical');
        expect(container.querySelector('nav')).toHaveClass('navbar-expand-wide');
        expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'false');
        expect(screen.queryByTestId('explicit')).toBeNull();
        const stock = render(Col, { sizing: 16 as never, offset: 15 as never });
        expect(stock.container.firstElementChild?.className).toBe('col');

        viewport.setWidth(940);
        await waitFor(() => expect(screen.getByTestId('explicit')).toHaveClass('offcanvas-wide'));
        expect(screen.getByTestId('inherited')).toHaveClass('offcanvas');
        expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'true');

        await rerender({ layout: { gridColumns: 8, gridBreakpoints: { phone: 0, wide: 1100 } } });
        await waitFor(() => expect(screen.queryByTestId('explicit')).toBeNull());
        expect(screen.queryByTestId('inherited')).toBeNull();
        expect(container.querySelector('.row > div')?.className).toBe('col-8 order-5');
        expect(viewport.listenerCount('(min-width: 940px)')).toBe(0);
        expect(viewport.listenerCount('(min-width: 1100px)')).toBeGreaterThan(0);
        unmount();
        await waitFor(() => expect(viewport.totalListeners()).toBe(0));
    });

    it.each([
        {},
        { wide: 900 },
        { phone: 0, wide: NaN },
        { phone: 0, wide: 0 },
        { phone: 0, 'bad key': 900 },
        Object.create({ phone: 0, wide: 900 })
    ])('rejects invalid minimum maps %o', (gridBreakpoints) => {
        expect(() => render(CustomLayout, { layout: { gridBreakpoints } })).toThrow(/gridBreakpoints/);
    });

    it.each([0, -1, 1.5, 65, '16', Infinity])('rejects invalid gridColumns %s', (gridColumns) => {
        expect(() => render(CustomLayout, { layout: { gridColumns } })).toThrow(/gridColumns/);
    });
});
