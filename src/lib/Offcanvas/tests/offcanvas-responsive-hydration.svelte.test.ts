import { mockMatchMedia } from '$lib/common/tests/mock-match-media.js';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { resolve } from 'node:path';
import { flushSync, hydrate, tick, unmount } from 'svelte';
import { createServer } from 'vite';
import { afterEach, beforeAll, beforeEach, expect, it, vi } from 'vitest';
import NavbarPanel from './offcanvas-navbar-test.svelte';
import ResponsiveForm from './offcanvas-responsive-form-test.svelte';
import Standalone from './offcanvas-xs-test.svelte';

const cases = [
    { name: 'standalone', file: 'offcanvas-xs-test.svelte', Fixture: Standalone, props: { renderResponsiveContent: true, showOnBreakpoint: 'lg' } },
    {
        name: 'explicit Navbar',
        file: 'offcanvas-navbar-test.svelte',
        Fixture: NavbarPanel,
        props: { renderResponsiveContent: true, showOnBreakpoint: 'lg', useBackdrop: true }
    },
    {
        name: 'Navbar with an explicit server association',
        file: 'offcanvas-navbar-test.svelte',
        Fixture: NavbarPanel,
        props: { renderResponsiveContent: true, useBackdrop: true, id: 'navigation', ariaControls: 'navigation' }
    },
    {
        name: 'inherited Navbar',
        file: 'offcanvas-navbar-test.svelte',
        Fixture: NavbarPanel,
        props: { renderResponsiveContent: true, showOnBreakpoint: undefined, useBackdrop: true }
    }
] as const;
const forms = [
    { name: 'default', initiallyPresent: false, props: {} },
    { name: 'disabled', initiallyPresent: false, props: { renderResponsiveContent: false } },
    { name: 'opted in', initiallyPresent: true, props: { renderResponsiveContent: true } }
] as const;
const html = new Map<string, string>();
beforeAll(async () => {
    const server = await createServer({
        configFile: false,
        plugins: [svelte({ configFile: resolve('svelte.config.js') })],
        resolve: { alias: { $lib: resolve('src/lib') } },
        server: { middlewareMode: true, hmr: false, ws: false },
        appType: 'custom'
    });
    try {
        const { render } = await server.ssrLoadModule('svelte/server');
        for (const { name, file, props } of [...cases, ...forms.map((item) => ({ ...item, file: 'offcanvas-responsive-form-test.svelte' }))]) {
            const { default: Fixture } = await server.ssrLoadModule(resolve(import.meta.dirname, file));
            html.set(name, render(Fixture, { props }).body);
        }
    } finally {
        await server.close();
    }
}, 30000);
beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

it.each(forms)('tracks native form participation on mobile ($name)', async ({ name, props, initiallyPresent }) => {
    mockMatchMedia(390);
    const target = document.createElement('div');
    target.innerHTML = html.get(name)!;
    document.body.append(target);
    const instance = hydrate(ResponsiveForm, { target, props, recover: false });
    try {
        await vi.advanceTimersByTimeAsync(400);
        const form = target.querySelector('form')!;
        function expectFields(includesDrawer: boolean) {
            expect({ valid: form.checkValidity(), fields: Object.fromEntries(new FormData(form)) }).toEqual({
                valid: !includesDrawer,
                fields: includesDrawer ? { visible: 'ready', drawerField: '' } : { visible: 'ready' }
            });
        }
        expectFields(initiallyPresent);
        form.querySelector('button')!.click();
        await vi.advanceTimersByTimeAsync(400);
        expectFields(true);
        form.querySelector<HTMLButtonElement>('.btn-close')!.click();
        await vi.advanceTimersByTimeAsync(400);
        expectFields(false);
    } finally {
        await unmount(instance);
        target.remove();
    }
});

it.each(cases.flatMap((item) => [390, 1280].map((width) => ({ ...item, width }))))(
    'hydrates closed $name at $width px without replacing panel content',
    async ({ name, Fixture, props, width }) => {
        mockMatchMedia(width);
        const target = document.createElement('div');
        target.innerHTML = html.get(name)!;
        const body = target.querySelector('.offcanvas-body');
        expect(body).not.toBeNull();
        const panel = body!.parentElement!;
        const toggler = target.querySelector<HTMLButtonElement>('button.navbar-toggler');
        const explicitControls = 'ariaControls' in props ? props.ariaControls : undefined;
        if (Fixture === NavbarPanel) {
            expect(toggler).toHaveAttribute('aria-expanded', 'false');
            expect(toggler).toHaveClass('collapsed');
            if (explicitControls) {
                expect(panel.id).toBe(explicitControls);
                expect(toggler).toHaveAttribute('aria-controls', explicitControls);
            } else {
                // Automatic registration runs in the panel's client-only attachment.
                expect(toggler).not.toHaveAttribute('aria-controls');
            }
        }
        const events: string[] = [];
        for (const type of ['introstart', 'introend', 'outrostart', 'outroend']) {
            panel.addEventListener(type, () => events.push(type));
        }
        document.body.append(target);
        const instance = hydrate(Fixture, { target, props, recover: false });
        try {
            flushSync();
            await tick();
            await vi.advanceTimersByTimeAsync(400);
            expect(target.querySelector('.offcanvas-body')).toBe(body);
            expect(body!.parentElement).toBe(panel);
            expect(panel.classList.contains('show')).toBe(width >= 992);
            expect(panel).not.toHaveAttribute('role');
            expect(panel).not.toHaveAttribute('aria-modal');
            expect(target.querySelector('.offcanvas-backdrop')).toBeNull();
            expect(document.body).not.toHaveAttribute('data-scrollbar-lock-count');
            expect(events).toEqual([]);
            if (toggler) {
                expect(toggler).toHaveAttribute('aria-controls', panel.id);
                expect(toggler).toHaveAttribute('aria-expanded', String(width >= 992));
            }
            if (toggler && width < 992) {
                toggler.focus();
                toggler.click();
                await vi.advanceTimersByTimeAsync(400);
                expect(events).toEqual(['introstart', 'introend']);
                expect(panel).toHaveAttribute('role', 'dialog');
                expect(panel).toHaveAttribute('aria-modal', 'true');
                expect(panel.querySelector('.btn-close')).toHaveFocus();
                expect(target.querySelector('.offcanvas-backdrop')).toBeInTheDocument();
                expect(toggler).toHaveAttribute('aria-expanded', 'true');

                window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
                await vi.advanceTimersByTimeAsync(100);
                expect(events).toEqual(['introstart', 'introend', 'outrostart']);
                expect(panel).toHaveClass('show');
                expect(toggler).toHaveAttribute('aria-controls', panel.id);
                expect(document.body).toHaveAttribute('data-scrollbar-lock-count', '1');
                expect(toggler).toHaveFocus();
                await vi.advanceTimersByTimeAsync(300);
                expect(events).toEqual(['introstart', 'introend', 'outrostart', 'outroend']);
                expect(panel).not.toBeInTheDocument();
                expect(target.querySelector('.offcanvas-backdrop')).toBeNull();
                expect(document.body).not.toHaveAttribute('data-scrollbar-lock-count');
                if (explicitControls) expect(toggler).toHaveAttribute('aria-controls', explicitControls);
                else expect(toggler).not.toHaveAttribute('aria-controls');
                expect(toggler).toHaveAttribute('aria-expanded', 'false');

                toggler.click();
                await vi.advanceTimersByTimeAsync(400);
                expect(target.querySelector('[role="dialog"] .btn-close')).toHaveFocus();
                expect(document.body).toHaveAttribute('data-scrollbar-lock-count', '1');
            }
        } finally {
            await unmount(instance);
            target.remove();
        }
    }
);
