import { render } from 'svelte/server';
import { expect, it } from 'vitest';
import type { Offcanvas } from '$lib/index.js';
import CustomLayout from '../../common/tests/custom-layout.svelte';
import NavbarPanel from './offcanvas-navbar-test.svelte';
import Standalone from './offcanvas-xs-test.svelte';

it.each([
    ['standalone', Standalone, 'lg', 'offcanvas-lg'],
    ['explicit Navbar', NavbarPanel, 'lg', 'offcanvas-lg'],
    ['inherited Navbar', NavbarPanel, undefined, 'offcanvas']
] as const)('renders closed %s content for Bootstrap to lay out before hydration', (_, Fixture, showOnBreakpoint, panelClass) => {
    const { body } = render(Fixture, { props: { showOnBreakpoint } });
    expect(body).toContain(`class="${panelClass} offcanvas-start"`);
    expect(body).toContain('class="offcanvas-body"');
    expect(body).not.toMatch(/role="dialog"|aria-modal|offcanvas-backdrop| inert| hidden/);
});

it.each([undefined, 'xs', 'unknown', '__proto__'])('omits a closed standalone overlay for %s', (name) => {
    const { body } = render(Standalone, { props: { showOnBreakpoint: name as Offcanvas.RootProps['showOnBreakpoint'] } });
    expect(body).not.toContain('xs-panel');
});

it('uses configured positive minima for explicit and inherited panels', () => {
    const layout = { gridBreakpoints: { phone: 0, wide: 940 } };
    const { body } = render(CustomLayout, { props: { layout } });
    expect(body).toContain('class="offcanvas-wide offcanvas-start"');
    expect(body).toContain('navbar-expand-wide');
    expect(body).toContain('class="offcanvas offcanvas-start"');
});
