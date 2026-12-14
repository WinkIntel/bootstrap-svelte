/// <reference types="@testing-library/jest-dom" />
import '@testing-library/jest-dom/vitest';
import { render } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import { describe, expect, test } from 'vitest';
import { ProgressBar } from '../index.js';
import ProgressIndeterminateTest from './progress-indeterminate-test.svelte';

describe('ProgressBar.svelte', () => {
    test('renders with default properties', () => {
        const { container } = render(ProgressBar);
        const progressElement = container.querySelector('div[role="progressbar"]');
        const barElement = progressElement?.querySelector('div.progress-bar');

        // Check essential properties
        expect(progressElement).toHaveClass('progress');
        expect(progressElement).toHaveAttribute('aria-label', 'Progress Bar');
        expect(progressElement).toHaveAttribute('aria-valuemin', '0');
        expect(progressElement).toHaveAttribute('aria-valuemax', '100');
        expect(progressElement).toHaveAttribute('aria-valuenow', '0');
        expect(barElement).toBeInTheDocument();
        expect(barElement).toHaveClass('progress-bar');
        expect(barElement).toHaveStyle('width: 0%');
    });

    test.each([
        [60, 0, 100, 0, 100, 60, '60%'],
        [15, 10, 20, 10, 20, 15, '50%'],
        [-1, 0, 100, 0, 100, 0, '0%'],
        [101, 0, 100, 0, 100, 100, '100%'],
        [10, 10, 10, 0, 100, 0, '0%'],
        [15, 20, 10, 0, 100, 0, '0%'],
        [Number.NaN, 0, 100, 0, 100, 0, '0%'],
        [10, Number.POSITIVE_INFINITY, 100, 0, 100, 0, '0%'],
        [10, 0, Number.NEGATIVE_INFINITY, 0, 100, 0, '0%']
    ])('normalizes now=%s, min=%s, max=%s into a finite accessible state', (valueNow, valueMin, valueMax, ariaMin, ariaMax, ariaNow, width) => {
        const { container } = render(ProgressBar, { props: { valueNow, valueMin, valueMax } });
        const progressElement = container.querySelector('div[role="progressbar"]');
        const barElement = progressElement?.querySelector('div.progress-bar');

        expect(progressElement).toHaveAttribute('aria-valuenow', String(ariaNow));
        expect(progressElement).toHaveAttribute('aria-valuemin', String(ariaMin));
        expect(progressElement).toHaveAttribute('aria-valuemax', String(ariaMax));
        expect(barElement).toHaveStyle(`width: ${width}`);
    });

    test.each([false, true])('omits value semantics and computed widths when indeterminate (stacked=%s)', async (stacked) => {
        const { getByRole, rerender } = render(ProgressIndeterminateTest, {
            props: {
                stacked,
                isIndeterminate: true,
                ariaLabel: 'Loading page',
                'aria-valuenow': 99,
                'aria-valuemin': 1,
                'aria-valuemax': 200,
                valueNow: 45,
                class: 'loading-track',
                style: 'height: 6px;',
                backgroundColorVariant: 'success',
                barProps: { class: 'loading-bar', isAnimated: true, isStriped: true, style: 'opacity: 0.8;' }
            }
        });
        const progress = getByRole('progressbar', { name: 'Loading page' });
        const bar = progress.querySelector<HTMLElement>('.progress-bar')!;

        expect(progress).not.toHaveAttribute('aria-valuenow');
        expect(progress).not.toHaveAttribute('aria-valuemin');
        expect(progress).not.toHaveAttribute('aria-valuemax');
        expect(progress.style.width).toBe('');
        expect(bar.style.width).toBe('');
        expect(progress).toHaveClass('progress', 'loading-track');
        expect(bar).toHaveClass('progress-bar', 'loading-bar', 'bg-success', 'progress-bar-striped', 'progress-bar-animated');
        expect(bar).toHaveAttribute('data-bs-theme', 'dark');
        expect(progress).toHaveStyle('height: 6px');
        expect(bar).toHaveStyle('opacity: 0.8');
        expect(progress).not.toHaveAttribute('isIndeterminate');

        await rerender({ isIndeterminate: false });
        expect(progress).toHaveAttribute('aria-valuenow', '45');
        expect(progress).toHaveAttribute('aria-valuemin', '0');
        expect(progress).toHaveAttribute('aria-valuemax', '100');
        expect(stacked ? progress : bar).toHaveStyle('width: 45%');

        await rerender({ isIndeterminate: true });
        expect(progress).not.toHaveAttribute('aria-valuenow');
        expect(progress.style.width).toBe('');
        expect(bar.style.width).toBe('');
    });

    test.each([false, true])('preserves consumer widths when indeterminate (stacked=%s)', (stacked) => {
        const { getByRole } = render(ProgressIndeterminateTest, {
            props: {
                stacked,
                isIndeterminate: true,
                style: 'width: 80%; height: 8px;',
                barProps: { style: 'width: 35%; opacity: 0.5;' }
            }
        });
        const progress = getByRole('progressbar');
        expect(progress).toHaveStyle('width: 80%; height: 8px;');
        expect(progress.querySelector('.progress-bar')).toHaveStyle('width: 35%; opacity: 0.5;');
    });

    test.each([false, true])('keeps explicit value text consumer-controlled across modes (stacked=%s)', async (stacked) => {
        const { getByRole, rerender } = render(ProgressIndeterminateTest, {
            props: { stacked, isIndeterminate: true, 'aria-valuetext': 'Loading files' }
        });
        const progress = getByRole('progressbar');
        expect(progress).toHaveAttribute('aria-valuetext', 'Loading files');
        expect(progress).not.toHaveAttribute('aria-valuenow');

        await rerender({ isIndeterminate: false, valueNow: 40, 'aria-valuetext': '4 of 10 files' });
        expect(progress).toHaveAttribute('aria-valuetext', '4 of 10 files');
        expect(progress).toHaveAttribute('aria-valuenow', '40');

        await rerender({ isIndeterminate: true, 'aria-valuetext': undefined });
        expect(progress).not.toHaveAttribute('aria-valuetext');
        expect(progress).not.toHaveAttribute('aria-valuenow');
    });

    test.each(['light', 'warning', 'info'] as const)('uses dark label text on the %s bar', (backgroundColorVariant) => {
        const { getByRole } = render(ProgressBar, {
            props: {
                backgroundColorVariant,
                valueNow: 50,
                children: createRawSnippet(() => ({ render: () => '<span>50%</span>' }))
            }
        });
        const bar = getByRole('progressbar').querySelector<HTMLElement>('.progress-bar')!;

        expect(bar).toHaveClass(`bg-${backgroundColorVariant}`);
        expect(bar).toHaveTextContent('50%');
        expect(getComputedStyle(bar).getPropertyValue('--bs-progress-bar-color')).toBe('#000');
    });

    test('restores Bootstrap label defaults when switching to a dark or unstyled bar', async () => {
        const { getByRole, rerender } = render(ProgressBar, { props: { backgroundColorVariant: 'info' } });
        const bar = getByRole('progressbar').querySelector<HTMLElement>('.progress-bar')!;

        await rerender({ backgroundColorVariant: 'dark' });
        expect(bar).toHaveClass('bg-dark');
        expect(bar).toHaveAttribute('data-bs-theme', 'dark');
        expect(getComputedStyle(bar).getPropertyValue('--bs-progress-bar-color')).toBe('');

        await rerender({ backgroundColorVariant: undefined });
        expect(bar).toHaveClass('progress-bar', { exact: true });
        expect(bar).not.toHaveAttribute('data-bs-theme');
        expect(getComputedStyle(bar).getPropertyValue('--bs-progress-bar-color')).toBe('');
    });

    test('preserves the container height and label color override on a standalone warning bar', () => {
        const { getByRole } = render(ProgressBar, {
            props: {
                backgroundColorVariant: 'warning',
                valueNow: 40,
                style: 'height: 10px; --bs-progress-bar-color: purple'
            }
        });

        expect(getByRole('progressbar')).toHaveStyle({ height: '10px', '--bs-progress-bar-color': 'purple' });
    });

    test('keeps label, opacity and theme overrides on a striped stacked bar', () => {
        const { getByRole } = render(ProgressIndeterminateTest, {
            props: {
                stacked: true,
                valueNow: 40,
                backgroundColorVariant: 'warning',
                style: '--bs-progress-bar-color: purple',
                barProps: { class: 'custom-bar bg-opacity-50', isStriped: true, style: 'color: navy', 'data-bs-theme': 'light' }
            }
        });
        const progress = getByRole('progressbar');
        const bar = progress.querySelector<HTMLElement>('.progress-bar')!;

        expect(progress).toHaveStyle({ width: '40%', '--bs-progress-bar-color': 'purple' });
        expect(bar).toHaveClass('bg-warning', 'custom-bar', 'bg-opacity-50', 'progress-bar-striped');
        expect(bar).not.toHaveClass('text-bg-warning');
        expect(getComputedStyle(bar).color).toBe('rgb(0, 0, 128)');
        expect(bar).toHaveAttribute('data-bs-theme', 'light');
    });

    test('renders with background color variant', () => {
        const { container } = render(ProgressBar, {
            props: {
                backgroundColorVariant: 'success',
                valueNow: 25
            }
        });
        const barElement = container.querySelector('div.progress-bar');

        expect(barElement).toHaveClass('bg-success');
        expect(barElement).toHaveAttribute('data-bs-theme', 'dark');
    });

    test('renders with striped style', () => {
        const { container } = render(ProgressBar, {
            props: {
                barProps: {
                    isStriped: true
                },
                valueNow: 40
            }
        });
        const barElement = container.querySelector('div.progress-bar');

        expect(barElement).toHaveClass('progress-bar-striped');
        expect(barElement).not.toHaveClass('progress-bar-animated');
    });

    test('renders with animated striped style', () => {
        const { container } = render(ProgressBar, {
            props: {
                barProps: {
                    isStriped: true,
                    isAnimated: true
                },
                valueNow: 75
            }
        });
        const barElement = container.querySelector('div.progress-bar');

        expect(barElement).toHaveClass('progress-bar-striped');
        expect(barElement).toHaveClass('progress-bar-animated');
    });

    test('renders with custom aria label', () => {
        const { container } = render(ProgressBar, {
            props: {
                ariaLabel: 'Download Progress'
            }
        });
        const progressElement = container.querySelector('div[role="progressbar"]');

        expect(progressElement).toHaveAttribute('aria-label', 'Download Progress');
    });

    test('uses a native aria-label when ariaLabel is absent', () => {
        const { container } = render(ProgressBar, {
            props: {
                'aria-label': 'Native progress label'
            }
        });
        const progressElement = container.querySelector('div[role="progressbar"]');

        expect(progressElement).toHaveAttribute('aria-label', 'Native progress label');
    });

    test('keeps owned accessibility semantics while preserving unrelated native attributes', () => {
        const { container } = render(ProgressBar, {
            props: {
                ariaLabel: 'Custom progress label',
                'aria-label': 'Native progress label',
                'aria-valuemin': 99,
                'aria-valuemax': 1,
                'aria-valuenow': 50,
                'data-testid': 'protected-progress',
                role: 'status',
                valueMax: 20,
                valueMin: 10,
                valueNow: 15
            }
        });
        const progressElement = container.querySelector('[data-testid="protected-progress"]');

        expect(progressElement).toHaveAttribute('aria-label', 'Custom progress label');
        expect(progressElement).toHaveAttribute('aria-valuemin', '10');
        expect(progressElement).toHaveAttribute('aria-valuemax', '20');
        expect(progressElement).toHaveAttribute('aria-valuenow', '15');
        expect(progressElement).toHaveAttribute('role', 'progressbar');
    });

    test('renders with children content', () => {
        const { container } = render(ProgressBar, {
            props: {
                valueNow: 50,
                children: createRawSnippet(() => ({
                    render: () => '50%'
                }))
            }
        });
        const barElement = container.querySelector('div.progress-bar');

        expect(barElement).toHaveTextContent('50%');
    });

    test('applies custom class to progress container', () => {
        const { container } = render(ProgressBar, {
            props: {
                class: 'custom-progress'
            }
        });
        const progressElement = container.querySelector('div[role="progressbar"]');

        expect(progressElement).toHaveClass('progress');
        expect(progressElement).toHaveClass('custom-progress');
    });

    test('applies custom styles to progress container', () => {
        const { container } = render(ProgressBar, {
            props: {
                style: 'height: 10px; margin-top: 20px;'
            }
        });
        const progressElement = container.querySelector('div[role="progressbar"]');

        expect(progressElement).toHaveAttribute('style');
        expect(progressElement?.getAttribute('style')).toContain('height: 10px');
        expect(progressElement?.getAttribute('style')).toContain('margin-top: 20px');
    });

    test('applies custom class to bar element', () => {
        const { container } = render(ProgressBar, {
            props: {
                barProps: {
                    class: 'custom-bar'
                }
            }
        });
        const barElement = container.querySelector('div.progress-bar');

        expect(barElement).toHaveClass('progress-bar');
        expect(barElement).toHaveClass('custom-bar');
    });
});
