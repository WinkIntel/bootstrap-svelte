import type { DivElement } from '$lib/common/types.js';
import type { DefaultButtonColorVariant } from '../Button/types.js';
import type { HTMLInputAttributes } from 'svelte/elements';

export type ButtonGroupSize = 'sm' | 'lg' | '';
export type ButtonCheckType = 'checkbox' | 'radio';

export type ButtonCheckRootProps = Omit<HTMLInputAttributes, 'class' | 'size' | 'type'> & {
    class?: string;
    colorVariant?: DefaultButtonColorVariant;
    elementRef?: HTMLInputElement | null;
    labelClass?: string;
    labelElementRef?: HTMLLabelElement | null;
    type?: ButtonCheckType;
};

export type ButtonGroupRootProps = Omit<DivElement, 'role'> & {
    ariaLabel?: string;
    isVertical?: boolean;
    size?: ButtonGroupSize;
};

export type ButtonToolbarRootProps = Omit<DivElement, 'role'> & {
    ariaLabel?: string;
};
