import { render, screen, within } from '@testing-library/svelte';
import { describe, expect, it } from 'vitest';
import BreadcrumbCurrentTest from './breadcrumb-current-test.svelte';

function expectOnlyCurrent(label: string, linkedLabel: string) {
    const current = screen.getByText(label);
    const link = screen.getByRole('link', { name: linkedLabel });
    const linkedItem = link.closest('li');

    expect(current).toHaveClass('active');
    expect(current).toHaveAttribute('aria-current', 'page');
    expect(within(current).queryByRole('link')).not.toBeInTheDocument();
    expect(linkedItem).not.toHaveClass('active');
    expect(linkedItem).not.toHaveAttribute('aria-current');
    expect(screen.getByRole('list').querySelectorAll('[aria-current="page"]')).toHaveLength(1);
    return link;
}

describe('Breadcrumb current item', () => {
    it('keeps only the root-selected item current when both props start active', () => {
        render(BreadcrumbCurrentTest, { firstActive: true, secondActive: true });
        const firstLink = expectOnlyCurrent('Second', 'First');
        expect(firstLink).toHaveAttribute('href', '/first');
        expect(firstLink).toHaveAttribute('title', 'First link');
    });

    it('keeps class, aria-current, and links in sync through a selection change', async () => {
        const { rerender } = render(BreadcrumbCurrentTest);
        expectOnlyCurrent('First', 'Second');

        await rerender({ firstActive: true, secondActive: true });
        expectOnlyCurrent('Second', 'First');

        await rerender({ firstActive: false, secondActive: true });
        const firstLink = expectOnlyCurrent('Second', 'First');
        expect(firstLink).toHaveAttribute('href', '/first');
        expect(firstLink).toHaveAttribute('title', 'First link');

        await rerender({ firstActive: false, secondActive: false });
        expect(screen.getAllByRole('link')).toHaveLength(2);
        expect(screen.getByRole('list').querySelector('.active, [aria-current]')).not.toBeInTheDocument();
    });

    it('keeps the current selection when its HTML id changes', async () => {
        const { rerender } = render(BreadcrumbCurrentTest);

        await rerender({ firstId: 'renamed' });
        expectOnlyCurrent('First', 'Second');
        expect(screen.getByText('First')).toHaveAttribute('id', 'renamed');
    });
});
