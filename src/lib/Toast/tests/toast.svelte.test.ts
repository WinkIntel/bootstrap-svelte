import { Toast } from '$lib/index.js';
import { render, screen } from '@testing-library/svelte';
import { describe, expect, it } from 'vitest';
import ToastBasicTest from './toast-basic-test.svelte';

describe('Toast Component', () => {
    it('should render basic toast with header and body', () => {
        render(ToastBasicTest);

        // Check if toast root component is rendered
        const toast = screen.getByTestId('toast');
        expect(toast).toHaveClass('toast');
        expect(toast).toHaveClass('fade');
        expect(toast).toHaveClass('show');
        expect(toast).toHaveAttribute('id', 'test-toast');
        expect(toast).toHaveAttribute('role', 'alert');
        expect(toast).toHaveAttribute('aria-live', 'assertive');
        expect(toast).toHaveAttribute('aria-atomic', 'true');

        // Check if toast header is rendered
        const header = screen.getByTestId('toast-header');
        expect(header).toHaveClass('toast-header');
        const headerContent = screen.getByTestId('toast-header-content');
        expect(headerContent).toHaveTextContent('Toast Title');

        // Check if toast body is rendered
        const body = screen.getByTestId('toast-body');
        expect(body).toHaveClass('toast-body');
        expect(body).toHaveTextContent('This is a toast message');

        // Check if close button is rendered in header (since isDismissible defaults to true)
        const closeButton = header.querySelector('.btn-close');
        expect(closeButton).not.toBeNull();
    });

    it('should render toast without fade effect', () => {
        render(ToastBasicTest);

        const noFadeToast = screen.getByTestId('no-fade-toast');
        expect(noFadeToast).toHaveClass('toast');
        expect(noFadeToast).not.toHaveClass('fade');
        expect(noFadeToast).toHaveClass('show');
    });

    it('should render toast header without dismiss button when isDismissible is false', () => {
        render(ToastBasicTest);

        const noDismissHeader = screen.getByTestId('no-dismiss-header');
        expect(noDismissHeader).toHaveClass('toast-header');

        // Should not find a close button in the header
        const closeButton = noDismissHeader.querySelector('.btn-close');
        expect(closeButton).toBeNull();
    });

    it('should render toast inside a container with specified placement', () => {
        render(ToastBasicTest);

        const container = screen.getByTestId('toast-container');
        expect(container).toHaveClass('toast-container');
        expect(container).toHaveClass('position-fixed');
        expect(container).toHaveClass('top-0');
        expect(container).toHaveClass('end-0');

        const containerToast = screen.getByTestId('container-toast');
        expect(containerToast).toHaveClass('toast');
        expect(container).toContainElement(containerToast);

        const containerBody = screen.getByTestId('container-body');
        expect(containerBody).toHaveTextContent('This toast is rendered in a container at top-end');
    });
});

describe('Toast.Container placement', () => {
    it('defaults to bottom-end when placement is omitted', () => {
        const { container } = render(Toast.Container);
        expect(container.firstElementChild).toHaveClass('bottom-0 end-0');
    });

    it.each(['unknown', 'toString', 'constructor', '__proto__'])('omits placement classes for invalid placement %s', (placement) => {
        const { container } = render(Toast.Container, { placement: placement as never });
        expect(container.firstElementChild).toHaveClass('toast-container position-fixed p-3', { exact: true });
    });
});
