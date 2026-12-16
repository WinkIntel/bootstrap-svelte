import type {
    HTMLAnchorAttributes,
    HTMLAttributes,
    HTMLButtonAttributes,
    HTMLFormAttributes,
    HTMLImgAttributes,
    HTMLInputAttributes,
    HTMLLabelAttributes,
    HTMLLiAttributes,
    HTMLSelectAttributes,
    HTMLTableAttributes,
    HTMLTdAttributes,
    HTMLTextareaAttributes,
    HTMLThAttributes
} from 'svelte/elements';

/**
 * Augment at the package root with the final keys/count from your Sass build.
 * Optional zeroBreakpoint names one BaseBreakpoint (default 'xs') to exclude from Offcanvas.Root’s showOnBreakpoint.
 * This type-only key must match the zero width in Sass and setBootstrapLayout.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface TypeOverrides {}

export type DefaultThemeColor = 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'light' | 'dark';
export type DefaultGridBreakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';
export type DefaultSpacer = 0 | 1 | 2 | 3 | 4 | 5;
export type DefaultGridColumns = 12;

type Resolve<K extends string, Stock> = K extends keyof TypeOverrides ? TypeOverrides[K] : Stock;

// Check each member, then reject the whole override if any key is invalid.
// Open index signatures (including template patterns) don't require any own keys.
type InvalidKey<K> = K extends string | number
    ? Record<never, never> extends Record<K, unknown>
        ? K
        : K extends number
          ? InvalidSpacerNumber<K>
          : K extends '' | `${string}${' ' | '\n' | '\t' | '\r'}${string}`
            ? K
            : never
    : K;
type InvalidSpacerNumber<N extends number> = `${N}` extends `-${string}` ? N : `${N}` extends `${bigint}` ? never : N;
type LiteralKeys<K, Kind extends string | number> = [K] extends [Kind] ? ([InvalidKey<K>] extends [never] ? K : never) : never;

// Match the runtime layout's /^[\w-]+$/ after LiteralKeys excludes empty and open keys.
type BreakpointCharacters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_-';
type InvalidBreakpoint<K> = K extends `${infer Char}${infer Rest}`
    ? BreakpointCharacters extends `${string}${Char}${string}`
        ? InvalidBreakpoint<Rest>
        : K
    : never;
type BreakpointKeys = LiteralKeys<Resolve<'gridBreakpoints', DefaultGridBreakpoint>, string>;

export type BaseColorVariant = LiteralKeys<Resolve<'themeColors', DefaultThemeColor>, string>;
export type BaseBreakpoint = [InvalidBreakpoint<BreakpointKeys>] extends [never] ? BreakpointKeys : never;
export type Spacer = LiteralKeys<Resolve<'spacers', DefaultSpacer>, string | number>;

/** A single positive integer up to 64. Stop even for malformed or excessively large overrides. */
type ColumnIndexes<Count, Indexes extends number[] = []> = Indexes['length'] extends Count
    ? [Count] extends [Indexes['length']]
        ? Indexes[number]
        : never
    : Indexes['length'] extends 64
      ? never
      : ColumnIndexes<Count, [...Indexes, Indexes['length']]>;
export type GridOffset = ColumnIndexes<Resolve<'gridColumns', DefaultGridColumns>>;
export type GridColumns = [GridOffset] extends [never] ? never : Resolve<'gridColumns', DefaultGridColumns>;
export type GridSize = Exclude<GridOffset, 0> | GridColumns;

/** Historical grid aliases follow $grid-columns. */
export type OneToTwelve = GridSize;
export type ZeroToEleven = GridOffset;

/** $grid-row-columns and the order utilities are independent of $grid-columns and $spacers. */
export type OneToSix = 1 | 2 | 3 | 4 | 5 | 6;
export type ZeroToFive = 0 | 1 | 2 | 3 | 4 | 5;
export type ColOrderValue = ZeroToFive | FirstOrLast;
export type BreakpointMap<T> = [BaseBreakpoint] extends [never] ? never : Partial<Record<BaseBreakpoint, T>>;

export type BackgroundColorVariant =
    `bg-${BaseColorVariant}` | 'bg-body' | 'bg-body-secondary' | 'bg-body-tertiary' | 'bg-white' | 'bg-black' | 'bg-transparent';

// Bootstrap maintains separate subtle and emphasis utility maps.
export type BackgroundSubtleColorVariant = `bg-${DefaultThemeColor}-subtle`;
export type BorderColorVariant = `border-${BaseColorVariant}` | `border-${DefaultThemeColor}-subtle` | 'border-white' | 'border-black';
export type TextBackgroundColorVariant = `text-bg-${BaseColorVariant}`;
export type TextColorVariant =
    `text-${BaseColorVariant}` | 'text-black' | 'text-white' | 'text-body' | 'text-body-secondary' | 'text-body-tertiary' | 'text-muted';
export type TextEmphasisColorVariant = `text-${DefaultThemeColor}-emphasis`;

/**
 * Represents the media queries available in Bootstrap 5.
 * See Bootstrap 5 documentation: https://getbootstrap.com/docs/5.3/layout/breakpoints/
 * The reason for using *.98px is to ensure that the media query is inclusive of the breakpoint.
 * See https://stackoverflow.com/a/54596322/22025584
 */
export const BreakpointBoxedMediaQuery: { [index: string]: string } = {
    xs: '(max-width: 575.98px)',
    sm: '(min-width: 576px) and (max-width: 767.98px)',
    md: '(min-width: 768px) and (max-width: 991.98px)',
    lg: '(min-width: 992px) and (max-width: 1199.98px)',
    xl: '(min-width: 1200px) and (max-width: 1399.98px)',
    xxl: '(min-width: 1400px)'
};

/**
 * Represents the media queries available in Bootstrap 5.
 * Only the maximum media queries are used.
 * See Bootstrap 5 documentation: https://getbootstrap.com/docs/5.3/layout/breakpoints/
 */
export const BreakpointMaximumMediaQuery: { [index: string]: string } = {
    xs: '(max-width: 575.98px)',
    sm: '(max-width: 576px)',
    md: '(max-width: 768px)',
    lg: '(max-width: 992px)',
    xl: '(max-width: 1200px)',
    xxl: '(max-width: 1400px)'
};

/**
 * Represents the media queries available in Bootstrap 5.
 * Only the minimum media queries are used.
 * See Bootstrap 5 documentation: https://getbootstrap.com/docs/5.3/layout/breakpoints/
 */
export const BreakpointMinimumMediaQuery: { [index: string]: string } = {
    xs: '(min-width: 0px)',
    sm: '(min-width: 576px)',
    md: '(min-width: 768px)',
    lg: '(min-width: 992px)',
    xl: '(min-width: 1200px)',
    xxl: '(min-width: 1400px)'
};

/**
 * Represents the options for auto or asterisk in Bootstrap.
 */
export type AutoOrAsterisk = 'auto' | '*';
export type FirstOrLast = 'first' | 'last';

/**
 * Represents the form control sizing options available in Bootstrap 5.
 * See Bootstrap 5 documentation: https://getbootstrap.com/docs/5.3/forms/form-control/#sizing
 */
export type FormControlSize = 'sm' | 'lg';

/**
 * Represents the input group sizing options available in Bootstrap 5.
 * See Bootstrap 5 documentation: https://getbootstrap.com/docs/5.3/forms/input-group/#sizing
 */
export type FormInputGroupSize = 'sm' | 'lg';

/**
 * Represents the levels of headings available in HTML's h1 to h6.
 * See HTML documentation: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/Heading_Elements
 */
export type HeadingLevels = 1 | 2 | 3 | 4 | 5 | 6;

/**
 * Represents the placement options available in Bootstrap 5.
 * See Bootstrap 5 documentation: https://getbootstrap.com/docs/5.3/components/popovers/#four-directions
 */
export type PopperPlacement = 'auto' | 'top' | 'bottom' | 'left' | 'right';

/**
 * Represents the offset options available in Bootstrap 5.
 * See Bootstrap 5 documentation: https://getbootstrap.com/docs/5.3/components/popovers/#offsets
 * See Popper.js documentation: https://popper.js.org/docs/v2/modifiers/offset/#options
 * The basic offset accepts an array with two numbers in the form [skidding, distance].
 */
export type PopperOffset = [number, number];

export type TextDirection = 'ltr' | 'rtl';

export type TextDecoration = 'underline' | 'line-through' | 'none';

/**
 * Represents the text decoration options available in Bootstrap 5.
 * See Bootstrap 5 documentation: https://getbootstrap.com/docs/5.3/utilities/vertical-align/
 */
export type VerticalAlign = 'baseline' | 'top' | 'middle' | 'bottom' | 'text-top' | 'text-bottom';

/**
 * The `WithElementRef` type is a utility type that extends a given type `T` with an optional `ref` property.
 */
export type WithElementRef<T, U extends HTMLElement = HTMLElement> = T & { elementRef?: U | null };

/**
 * Represents the HTML elements that can be used in Bootstrap components.
 * These elements are typically used as props in Svelte components to specify the type of element to render.
 */
export type AnchorElement = WithElementRef<HTMLAnchorAttributes>;
export type ButtonElement = WithElementRef<HTMLButtonAttributes>;
export type CaptionElement = WithElementRef<HTMLAttributes<HTMLElement>>;
export type DivElement = WithElementRef<HTMLAttributes<HTMLDivElement>>;
export type FormElement = WithElementRef<HTMLFormAttributes>;
export type HeadingElement = WithElementRef<HTMLAttributes<HTMLHeadingElement>>;
export type ImgElement = WithElementRef<HTMLImgAttributes>;
export type InputElement = WithElementRef<HTMLInputAttributes>;
export type LabelElement = WithElementRef<HTMLLabelAttributes>;
export type ListElement = OListElement | UListElement;
export type ListItemElement = WithElementRef<HTMLLiAttributes>;
export type NavElement = WithElementRef<HTMLAttributes<HTMLElement>>; // This is a generic type for navigation elements
export type OListElement = WithElementRef<HTMLAttributes<HTMLOListElement>>;
export type SelectElement = WithElementRef<HTMLSelectAttributes>;
export type SpanElement = WithElementRef<HTMLAttributes<HTMLSpanElement>>;
export type TableDataElement = WithElementRef<HTMLTdAttributes>;
export type TableElement = WithElementRef<HTMLTableAttributes>;
export type TableFootElement = WithElementRef<HTMLAttributes<HTMLTableSectionElement>>;
export type TableHeadElement = WithElementRef<HTMLAttributes<HTMLTableSectionElement>>;
export type TableHeaderElement = WithElementRef<HTMLThAttributes>;
export type TableBodyElement = WithElementRef<HTMLAttributes<HTMLTableSectionElement>>;
export type TableRowElement = WithElementRef<HTMLAttributes<HTMLTableRowElement>>;
export type TextAreaElement = WithElementRef<HTMLTextareaAttributes>;
export type UListElement = WithElementRef<HTMLAttributes<HTMLUListElement>>;
