import type { BaseColorVariant, WithElementRef } from '$lib/common/types.js';
import type { HTMLAnchorAttributes, HTMLButtonAttributes, HTMLInputAttributes } from 'svelte/elements';

export type ButtonAsAnchorElement = WithElementRef<Omit<HTMLAnchorAttributes, 'href' | 'type' | 'value'>> & {
    disabled?: HTMLButtonAttributes['disabled'];
    href: HTMLAnchorAttributes['href'];
    type?: never;
    value?: never;
};
export type ButtonAsButtonElement = WithElementRef<Omit<HTMLButtonAttributes, 'href' | 'type' | 'value'>> & {
    disabled?: HTMLButtonAttributes['disabled'];
    type?: HTMLButtonAttributes['type'];
    href?: never;
    value?: never;
};
export type ButtonAsInputElement = WithElementRef<Omit<HTMLInputAttributes, 'href' | 'size' | 'type' | 'value'>> & {
    disabled?: HTMLInputAttributes['disabled'];
    type?: HTMLInputAttributes['type'];
    href?: never;
    value?: string;
};

/** Augment this interface at the package root with extra Bootstrap Sass $theme-colors keys for Button. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type -- Empty until a consumer adds theme keys.
export interface ButtonThemeColors {}

type ThemeColor = Exclude<keyof ButtonThemeColors & string, 'link'>;
export type DefaultButtonColorVariant = BaseColorVariant | `outline-${BaseColorVariant}` | 'link';
export type ButtonColorVariant = DefaultButtonColorVariant | ThemeColor | `outline-${ThemeColor}`;

type ButtonProps<Color> = (ButtonAsAnchorElement | ButtonAsButtonElement | ButtonAsInputElement) & {
    colorVariant?: Color;
    size?: ButtonSize;
};

export type DefaultButtonRootProps = ButtonProps<DefaultButtonColorVariant>;
export type ButtonRootProps = ButtonProps<ButtonColorVariant>;
export type ButtonSize = 'sm' | 'lg' | '';
