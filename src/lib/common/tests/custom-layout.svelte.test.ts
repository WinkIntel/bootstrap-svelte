import { render, screen, waitFor } from '@testing-library/svelte';
import { describe, expect, it } from 'vitest';
import { mockMatchMedia } from './mock-match-media.js';
import CustomLayout from './custom-layout.svelte';
import LayoutProvider from './layout-provider.svelte';
import { LayoutStore } from './layout-store.svelte.js';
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
        expect(screen.getByTestId('explicit').className).toBe('offcanvas-wide offcanvas-start');
        expect(screen.getByTestId('inherited').className).toBe('offcanvas offcanvas-start');
        const stock = render(Col, { sizing: 16 as never, offset: 15 as never });
        expect(stock.container.firstElementChild?.className).toBe('col');

        viewport.setWidth(940);
        await waitFor(() => expect(screen.getByTestId('explicit')).toHaveClass('offcanvas-wide', 'show'));
        expect(screen.getByTestId('inherited')).toHaveClass('offcanvas', 'show');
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

    it('uses the configured zero width for modal fullscreen even when keys change', async () => {
        const { rerender } = render(CustomLayout, { layout: { gridBreakpoints: { wide: 940, phone: 0 } } });
        expect(screen.getByTestId('phone-dialog').className).toBe('modal-dialog');
        expect(screen.getByTestId('wide-dialog')).toHaveClass('modal-fullscreen-wide-down');
        await rerender({ layout: { gridBreakpoints: { wide: 0, phone: 600 } } });
        expect(screen.getByTestId('phone-dialog')).toHaveClass('modal-fullscreen-phone-down');
        expect(screen.getByTestId('wide-dialog').className).toBe('modal-dialog');
    });

    it('tracks prototype accessors on a runes class without repeating the getter for siblings', async () => {
        const store = new LayoutStore();
        let reads = 0;
        const read = () => {
            reads++;
            return store;
        };
        const { container } = render(LayoutProvider, { read, show: true });
        expect(container.querySelector('.col-16')).toBeInTheDocument();
        expect(container.querySelector('.col-wide-8')).toBeInTheDocument();
        expect(reads).toBe(1);

        store.gridColumns = 8;
        await waitFor(() => expect(container.querySelector('.col-16')).toBeNull());
        expect(container.querySelector('.col-wide-8')).toBeInTheDocument();
        expect(reads).toBe(2);

        store.name = 'desktop';
        await waitFor(() => expect(container.querySelector('.col-wide-8')).toBeNull());
        expect(reads).toBe(3);
    });

    it('validates the initial layout even without a consumer', () => {
        expect(() => render(LayoutProvider, { read: () => ({ gridColumns: 0 }) })).toThrow(RangeError);
    });

    it.each([null, undefined, false, 12, 'stock', []].map((value) => ({ value })))(
        'rejects non-layout result $value with setup guidance',
        ({ value }) => {
            expect(() => render(LayoutProvider, { read: () => value, show: true })).toThrow(
                expect.objectContaining({ name: 'RangeError', message: expect.stringMatching(/setBootstrapLayout.*return.*object/) })
            );
        }
    );

    it.each([
        {},
        { wide: 900 },
        { phone: 0, wide: NaN },
        { phone: 0, wide: 0 },
        { phone: 0, 'bad key': 900 },
        { phone: 0, 'x.l': 900 },
        Object.create({ phone: 0, wide: 900 })
    ])('rejects invalid minimum maps %o', (gridBreakpoints) => {
        expect(() => render(CustomLayout, { layout: { gridBreakpoints } })).toThrow(/gridBreakpoints/);
    });

    it.each([0, -1, 1.5, 65, '16', Infinity])('rejects invalid gridColumns %s', (gridColumns) => {
        expect(() => render(CustomLayout, { layout: { gridColumns } })).toThrow(/gridColumns/);
    });
});
