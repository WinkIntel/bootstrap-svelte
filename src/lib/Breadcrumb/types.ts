import type { HTMLAnchorAttributes } from 'svelte/elements';
import type { ListItemElement, OListElement } from '$lib/common/types.js';

export type BreadcrumbRootProps = OListElement & {
    ariaLabel?: string;
    divider?: string;
};

export type BreadcrumbItemProps = ListItemElement & {
    /** Applies active styling and aria-current and renders without a link. Mark only one item per root. */
    isActive?: boolean;
    href?: string;
    /** Attributes and handlers for the anchor, ignored when active. The top-level href always wins. */
    anchorProps?: Omit<HTMLAnchorAttributes, 'href' | 'children'>;
};
