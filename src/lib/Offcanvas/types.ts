import type { BaseBreakpoint, DivElement, HeadingElement, HeadingLevels, TextDirection, TypeOverrides } from '$lib/common/types.js';

export type OffcanvasBackdrop = 'static' | boolean;

// Match the entire designation against one key. A union or unknown key must not enable responsive panels.
type PositiveBreakpoints<Zero> = {
    [Key in BaseBreakpoint]: [Zero, Key] extends [Key, Zero] ? Exclude<BaseBreakpoint, Zero> : never;
}[BaseBreakpoint];

type OffcanvasKeys<Overrides> = 'zeroBreakpoint' extends keyof Overrides
    ? PositiveBreakpoints<Overrides['zeroBreakpoint']>
    : Exclude<BaseBreakpoint, 'xs'>;

export type OffcanvasBreakpoint = OffcanvasKeys<TypeOverrides>;
export type OffcanvasPlacement = 'start' | 'end' | 'top' | 'bottom';

export type OffcanvasRootProps = DivElement & {
    dir?: TextDirection;
    isBodyScrollable?: boolean;
    isKeyboardDismissible?: boolean;
    isShown?: boolean;
    onHide?: EventListener;
    onHidePrevented?: EventListener;
    onHidden?: EventListener;
    onShow?: EventListener;
    onShown?: EventListener;
    placement?: OffcanvasPlacement;
    /**
     * Initially render closed content for a positive breakpoint set here or inherited from Navbar, including during SSR.
     * Defaults to false. Dismissal still unmounts the panel. CSS-hidden controls participate in validation and FormData.
     */
    renderResponsiveContent?: boolean;
    /**
     * Show inline at or above a positive minimum. Types exclude TypeOverrides.zeroBreakpoint (default `xs`).
     * Omit for a standalone overlay or to inherit Navbar mode. A zero width acts like omission at runtime.
     */
    showOnBreakpoint?: OffcanvasBreakpoint;
    /**
     * Elements whose click handlers control this panel. Enabled primary presses are not outside dismissals.
     * Bind HTML or SVG references with bind:this (or bind:elementRef on Button).
     * A null list means no triggers; null/undefined entries and detached nodes are ignored.
     * Remove a reference to revoke ownership. No listeners or registrations outlive this prop or component.
     * This does not install click handlers, manage ARIA, or change trigger stacking above the backdrop.
     */
    triggerElements?: readonly (Element | null | undefined)[] | null;
    useBackdrop?: OffcanvasBackdrop;
};

export type OffcanvasHeaderProps = DivElement & {
    isDismissible?: boolean;
};

export type OffcanvasTitleProps = HeadingElement & {
    level?: HeadingLevels;
};

export type OffcanvasBodyProps = DivElement;
