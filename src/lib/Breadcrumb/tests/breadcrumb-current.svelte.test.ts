import { svelte } from '@sveltejs/vite-plugin-svelte';
import { render, screen } from '@testing-library/svelte';
import { resolve } from 'node:path';
import { flushSync, hydrate, unmount } from 'svelte';
import { createServer } from 'vite';
import { describe, expect, it } from 'vitest';
import BreadcrumbCurrentTest from './breadcrumb-current-test.svelte';

function expectCurrent(item: Element | null) {
    expect(item).toHaveClass('active');
    expect(item).toHaveAttribute('aria-current', 'page');
    expect(item?.querySelector('a')).toBeNull();
}

function expectLinked(item: Element | null) {
    expect(item).not.toHaveClass('active');
    expect(item).not.toHaveAttribute('aria-current');
    expect(item?.querySelector('a')).toBeInTheDocument();
}

describe('Breadcrumb current item', () => {
    it('keeps a still-flagged item current when another flag is cleared', async () => {
        const { container, rerender } = render(BreadcrumbCurrentTest, { firstActive: true, secondActive: true });
        await rerender({ secondActive: false });
        expectCurrent(container.querySelector('#first'));
        expectLinked(container.querySelector('#second'));
    });

    it('keeps a still-flagged item current when another active item is removed', async () => {
        const { container, rerender } = render(BreadcrumbCurrentTest, { firstActive: true, secondActive: true });
        await rerender({ showSecond: false });
        expect(container.querySelector('#second')).toBeNull();
        expectCurrent(container.querySelector('#first'));
    });

    it('does not change an existing active item when another active item mounts', async () => {
        const { container, rerender } = render(BreadcrumbCurrentTest, { showFirst: false, firstActive: true, secondActive: true });
        expectCurrent(container.querySelector('#second'));
        await rerender({ showFirst: true });
        expectCurrent(container.querySelector('#first'));
        expectCurrent(container.querySelector('#second'));
    });

    it('does not turn an active item without an href into a default hash link', () => {
        const { container } = render(BreadcrumbCurrentTest, { firstActive: true, secondActive: true });
        expectCurrent(container.querySelector('#first'));
        expectCurrent(container.querySelector('#second'));
        expect(screen.queryByRole('link')).not.toBeInTheDocument();
    });

    it('updates styling, ARIA and link together when props change', async () => {
        const { container, rerender } = render(BreadcrumbCurrentTest, { firstHref: '/first' });
        const first = container.querySelector('#first');
        const second = container.querySelector('#second');
        expectCurrent(first);
        expectLinked(second);

        await rerender({ firstActive: false, secondActive: true });
        expectLinked(first);
        expectCurrent(second);
        const link = screen.getByRole('link', { name: 'First' });
        expect(link).toHaveAttribute('href', '/first');
        expect(link).toHaveAttribute('title', 'First link');

        await rerender({ secondActive: false });
        expectLinked(first);
        expectLinked(second);
    });

    it('does not depend on the consumer HTML ID', async () => {
        const { container, rerender } = render(BreadcrumbCurrentTest, { firstId: '' });
        expectCurrent(screen.getByText('First'));
        await rerender({ firstId: 'renamed' });
        expectCurrent(container.querySelector('#renamed'));
    });

    it('keeps the same active, anchorless items in server HTML and after hydration', async () => {
        const props = { firstActive: true, secondActive: true };
        const server = await createServer({
            configFile: false,
            plugins: [svelte({ configFile: resolve('svelte.config.js') })],
            resolve: { alias: { $lib: resolve('src/lib') }, dedupe: ['svelte'] },
            server: { middlewareMode: true, hmr: false, ws: false, watch: null },
            appType: 'custom'
        });
        const target = document.createElement('div');
        try {
            const { default: Fixture } = await server.ssrLoadModule('/src/lib/Breadcrumb/tests/breadcrumb-current-test.svelte');
            const { render: renderServer } = await server.ssrLoadModule('svelte/server');
            target.innerHTML = renderServer(Fixture, { props }).body;
        } finally {
            await server.close();
        }

        document.body.append(target);
        let component: ReturnType<typeof BreadcrumbCurrentTest> | undefined;
        try {
            const first = target.querySelector('#first');
            const second = target.querySelector('#second');
            expectCurrent(first);
            expectCurrent(second);
            component = hydrate(BreadcrumbCurrentTest, { target, props, recover: false });
            flushSync();
            expect(target.querySelector('#first')).toBe(first);
            expect(target.querySelector('#second')).toBe(second);
            expectCurrent(first);
            expectCurrent(second);
        } finally {
            if (component) await unmount(component);
            target.remove();
        }
    }, 15000);
});
