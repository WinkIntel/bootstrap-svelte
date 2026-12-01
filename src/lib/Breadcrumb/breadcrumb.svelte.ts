import { Context } from '$lib/common/context.js';

const BreadcrumbRootContext = new Context<boolean>('breadcrumb-root');

export function initBreadcrumbRoot(): void {
    BreadcrumbRootContext.set(true);
}

export function requireBreadcrumbRoot(): void {
    if (!BreadcrumbRootContext.exists()) {
        throw new Error('BreadcrumbRootContext is not set. Please initialize it first.');
    }
}
