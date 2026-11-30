import { render, screen } from '@testing-library/svelte';
import { describe, expect, it } from 'vitest';
import Breadcrumb from '../breadcrumb.svelte';
import BreadcrumbBasicTest from './breadcrumb-basic-test.svelte';

describe('Breadcrumb Component', () => {
    it('should render basic breadcrumb with all sub-components', async () => {
        render(BreadcrumbBasicTest);

        // Check if basic breadcrumb components are rendered
        const breadcrumb = screen.getByTestId('basic-breadcrumb');
        expect(breadcrumb).toHaveClass('breadcrumb');

        // Check for individual breadcrumb items
        const homeItem = screen.getByTestId('breadcrumb-item-home');
        expect(homeItem).toHaveClass('breadcrumb-item');
        expect(homeItem).not.toHaveClass('active');

        const libraryItem = screen.getByTestId('breadcrumb-item-library');
        expect(libraryItem).toHaveClass('breadcrumb-item');
        expect(libraryItem).not.toHaveClass('active');

        // Check for active item
        const dataItem = screen.getByTestId('breadcrumb-item-data');
        expect(dataItem).toHaveClass('breadcrumb-item');
        expect(dataItem).toHaveClass('active');
        expect(dataItem).toHaveAttribute('aria-current', 'page');
    });

    it('keeps consumer styles when the divider is an image', () => {
        const divider = 'url("/chevron.svg")';
        const { container } = render(Breadcrumb, { divider, style: 'margin-top: 8px' });
        const nav = container.querySelector('nav');

        expect(nav).toHaveStyle({ '--bs-breadcrumb-divider': divider, marginTop: '8px' });
    });

    it.each([
        ["it's", "'it\\'s'"],
        ['line\nnext\rreturn\fform', "'line\\a next\\d return\\c form'"],
        ['trailing\\', "'trailing\\\\'"],
        ['\\203A', "'\\203A'"],
        ["it\\'s", "'it\\'s'"]
    ])('serializes text divider %j without changing existing CSS escapes', (divider, expected) => {
        const { container } = render(Breadcrumb, { divider, style: 'margin-top: 8px' });
        expect(container.querySelector('nav')).toHaveStyle({ '--bs-breadcrumb-divider': expected, marginTop: '8px' });
    });

    it.each([
        ['   URL(chevron.svg) \t', 'URL(chevron.svg)'],
        ['url("/chevron.svg") / ""', 'url("/chevron.svg") / ""'],
        ['url(chevron.svg) " ";', 'url(chevron.svg) " "'],
        ['url(  )', 'url(  )'],
        ['url(icons.svg;v=2)', 'url(icons.svg;v=2)'],
        ['url("data:image/svg+xml;utf8,%3Csvg%3E")', 'url("data:image/svg+xml;utf8,%3Csvg%3E")']
    ])('retains image content syntax in %j', (divider, expected) => {
        const { container } = render(Breadcrumb, { divider, style: 'margin-top: 8px' });
        expect(container.querySelector('nav')).toHaveStyle({ '--bs-breadcrumb-divider': expected, marginTop: '8px' });
    });

    it('renders the unquoted SVG divider copied from older docs and keeps caller styles', () => {
        const svg =
            "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='8' height='8'%3E%3Cpath d='M2.5 0L1 1.5 3.5 4 1 6.5 2.5 8l4-4-4-4z' fill='%236c757d'/%3E%3C/svg%3E";
        const { container } = render(Breadcrumb, { divider: `url(${svg})`, style: 'margin-top: 8px' });

        expect(container.querySelector('nav')).toHaveStyle({ '--bs-breadcrumb-divider': `url("${svg}")`, marginTop: '8px' });
    });

    it('treats a declaration separator after an image as text rather than raw CSS', () => {
        const divider = 'url(chevron.svg); url(second.svg)';
        const { container } = render(Breadcrumb, { divider });
        expect(container.querySelector('nav')).toHaveAttribute('style', `--bs-breadcrumb-divider: '${divider}';`);
    });

    it('preserves the trailing semicolon when no caller style is present', () => {
        const { container } = render(Breadcrumb, { divider: '>' });
        expect(container.querySelector('nav')).toHaveAttribute('style', "--bs-breadcrumb-divider: '>';");
    });

    it('distinguishes an empty divider from a nullish divider while keeping caller styles', async () => {
        const style = 'margin-top: 8px;';
        const { container, rerender } = render(Breadcrumb, { divider: '', style });
        expect(container.querySelector('nav')).toHaveStyle({ '--bs-breadcrumb-divider': "''", marginTop: '8px' });

        // A JavaScript caller may supply null even though the TypeScript prop is optional, not nullable.
        await rerender({ divider: null as unknown as string, style });
        expect(container.querySelector('nav')).toHaveAttribute('style', style);
    });

    it('keeps text beginning with url as text and preserves style-only usage', async () => {
        const { container, rerender } = render(Breadcrumb, { divider: 'url label' });

        expect(container.querySelector('nav')).toHaveStyle({ '--bs-breadcrumb-divider': "'url label'" });

        await rerender({ divider: undefined, style: 'margin-top: 8px;' });

        expect(container.querySelector('nav')).toHaveAttribute('style', 'margin-top: 8px;');
    });

    it('should render breadcrumb with custom dividers', () => {
        render(BreadcrumbBasicTest);

        // Test custom character divider
        const customDividerBreadcrumb = screen.getByTestId('breadcrumb-custom-divider');
        expect(customDividerBreadcrumb.parentElement).toHaveStyle("--bs-breadcrumb-divider: '>'");

        // Test SVG divider
        const svgDividerBreadcrumb = screen.getByTestId('breadcrumb-svg-divider');
        expect(svgDividerBreadcrumb.parentElement).toHaveStyle(
            `--bs-breadcrumb-divider: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='8' height='8'%3E%3Cpath d='M2.5 0L1 1.5 3.5 4 1 6.5 2.5 8l4-4-4-4z' fill='%236c757d'/%3E%3C/svg%3E")`
        );

        // Test empty divider
        const noDividerBreadcrumb = screen.getByTestId('breadcrumb-no-divider');
        expect(noDividerBreadcrumb.parentElement).toHaveStyle("--bs-breadcrumb-divider: ''");
    });
});
