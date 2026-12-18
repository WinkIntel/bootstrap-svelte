import { mockMatchMedia } from '$lib/common/tests/mock-match-media.js';
import { render } from '@testing-library/svelte';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { Offcanvas } from '../index.js';

beforeEach(() => {
    mockMatchMedia(390);
    vi.useFakeTimers();
});
afterEach(() => vi.useRealTimers());

function setup() {
    const onShown = vi.fn();
    const onHidden = vi.fn();
    const { container, rerender, unmount } = render(Offcanvas.Root, {
        showOnBreakpoint: 'lg',
        renderResponsiveContent: true,
        useBackdrop: false,
        onShown,
        onHidden
    });
    const panel = container.querySelector<HTMLElement>('.offcanvas-lg')!;
    panel.style.transitionProperty = 'opacity, transform';
    panel.style.transitionDuration = '2s, 0.6s';
    panel.style.transitionDelay = '50ms';
    return { panel, onShown, onHidden, rerender, unmount };
}

function transitionEnd(target: Element, propertyName: string) {
    target.dispatchEvent(Object.assign(new Event('transitionend', { bubbles: true }), { propertyName }));
}

it('finishes once on the panel transform without getAnimations and uses fly for a later dismissal', async () => {
    const { panel, onShown, onHidden, rerender } = setup();
    Object.defineProperty(panel, 'getAnimations', { value: undefined });
    const child = panel.appendChild(document.createElement('span'));
    await rerender({ isShown: true });
    await vi.advanceTimersByTimeAsync(100);
    transitionEnd(child, 'transform');
    transitionEnd(panel, 'opacity');
    expect(onShown).not.toHaveBeenCalled();
    transitionEnd(panel, 'transform');
    await vi.advanceTimersByTimeAsync(0);
    expect(onShown).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(800);
    expect(onShown).toHaveBeenCalledTimes(1);

    await rerender({ isShown: false });
    await vi.advanceTimersByTimeAsync(100);
    expect(panel).not.toHaveClass('hiding');
    await vi.advanceTimersByTimeAsync(300);
    expect(onHidden).toHaveBeenCalledTimes(1);
    expect(panel).not.toBeInTheDocument();
});

it('bounds the wait if no transform animation or transition event is available', async () => {
    const { onShown, rerender } = setup();
    await rerender({ isShown: true });
    await vi.advanceTimersByTimeAsync(625);
    expect(onShown).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(125);
    expect(onShown).toHaveBeenCalledTimes(1);
});

it('cleans up an uninspectable transition on unmount', async () => {
    const { panel, onShown, rerender, unmount } = setup();
    Object.defineProperty(panel, 'getAnimations', {
        value: () => {
            throw new Error('unsupported');
        }
    });
    await rerender({ isShown: true });
    await vi.advanceTimersByTimeAsync(100);
    expect(vi.getTimerCount()).toBeGreaterThan(0);
    await unmount();
    expect(vi.getTimerCount()).toBe(0);
    transitionEnd(panel, 'transform');
    expect(onShown).not.toHaveBeenCalled();
    expect(document.body).not.toHaveAttribute('data-scrollbar-lock-count');
});

it('completes without a timer when the transform has zero motion', async () => {
    const { panel, onShown, rerender } = setup();
    Object.defineProperty(panel, 'getAnimations', { value: undefined });
    panel.style.transitionProperty = 'none';
    await rerender({ isShown: true });
    await vi.advanceTimersByTimeAsync(0);
    expect(onShown).toHaveBeenCalledTimes(1);
});

it('measures the shortened reverse transition after adding hiding, even when it exceeds 350 ms', async () => {
    const { panel, onShown, onHidden, rerender } = setup();
    const intro = Object.assign(panel.animate([], 900), { transitionProperty: 'transform' });
    vi.spyOn(panel, 'getAnimations').mockImplementation(() =>
        panel.classList.contains('hiding') ? [Object.assign(panel.animate([], 530), { transitionProperty: 'transform' })] : [intro]
    );
    await rerender({ isShown: true });
    await vi.advanceTimersByTimeAsync(600);
    await rerender({ isShown: false });
    await vi.advanceTimersByTimeAsync(500);
    expect(panel).toBeInTheDocument();
    expect(panel).toHaveClass('hiding');
    expect(document.body).toHaveAttribute('data-scrollbar-lock-count', '1');
    await vi.advanceTimersByTimeAsync(60);
    expect(panel).not.toBeInTheDocument();
    expect(onHidden).toHaveBeenCalledTimes(1);
    expect(onShown).not.toHaveBeenCalled();
    expect(document.body).not.toHaveAttribute('data-scrollbar-lock-count');
});

it('uses the matching CSS duration and delay on interruption without getAnimations', async () => {
    const { panel, onShown, onHidden, rerender } = setup();
    Object.defineProperty(panel, 'getAnimations', { value: undefined });
    panel.style.transitionProperty = 'all, opacity';
    panel.style.transitionDuration = '600ms, 2s';
    await rerender({ isShown: true });
    await vi.advanceTimersByTimeAsync(450);
    await rerender({ isShown: false });
    await vi.advanceTimersByTimeAsync(625);
    expect(panel).toBeInTheDocument();
    expect(onShown).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(50);
    expect(panel).not.toBeInTheDocument();
    expect(onHidden).toHaveBeenCalledTimes(1);
});

it('discards the pending fallback on a rapid reopen and completes only the new intro', async () => {
    const { panel, onShown, onHidden, rerender } = setup();
    Object.defineProperty(panel, 'getAnimations', { value: undefined });
    await rerender({ isShown: true });
    await vi.advanceTimersByTimeAsync(200);
    await rerender({ isShown: false });
    await vi.advanceTimersByTimeAsync(100);
    expect(panel).toHaveClass('hiding');
    await rerender({ isShown: true });
    transitionEnd(panel, 'transform');
    await vi.advanceTimersByTimeAsync(800);
    expect(panel).not.toHaveClass('hiding');
    expect(onShown).toHaveBeenCalledTimes(1);
    expect(onHidden).not.toHaveBeenCalled();
});

it('does not hold a motionless reversal open for the standard fly duration', async () => {
    const { panel, onShown, onHidden, rerender } = setup();
    await rerender({ isShown: true });
    await vi.advanceTimersByTimeAsync(100);
    panel.style.transitionDuration = '0s';
    panel.style.transitionDelay = '0s';
    await rerender({ isShown: false });
    await vi.advanceTimersByTimeAsync(0);
    expect(panel).not.toBeInTheDocument();
    expect(onHidden).toHaveBeenCalledTimes(1);
    expect(onShown).not.toHaveBeenCalled();
});
