'use client';

import { forwardRef, ButtonHTMLAttributes } from 'react';
import styles from './Button.module.scss';
import { createBem } from '@/utiles/bem';
import { cn } from '@/utiles/cn';

export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    size?: ButtonSize;
    fullWidth?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ children, size = 'md', fullWidth = false, disabled = false, className, ...props }, ref) => {
        const baseClasses = [
            'inline-flex items-center justify-center',
            'font-bold transition-all duration-200',
            size === 'sm' && 'px-4 py-2 text-xs',
            size === 'md' && 'px-6 py-3 text-sm',
            size === 'lg' && 'px-8 py-4 text-base',
            'rounded-md',
            fullWidth && 'w-full',
            className,
        ]
            .filter(Boolean)
            .join(' ');

        const bem = createBem('button', styles);
        const modifierClasses = [
            bem(),
            size && bem(null, `size_${size}`),
            fullWidth && bem(null, 'fullWidth'),
            disabled && bem(null, 'disabled'),
        ]
            .filter(Boolean)
            .join(' ');

        const combinedClasses = cn(bem, modifierClasses, baseClasses, className);
        console.log(combinedClasses);

        return (
            <button
                ref={ref}
                className={combinedClasses}
                disabled={disabled}
                aria-disabled={disabled}
                data-size={size}
                {...props}
            >
                <span className={styles.button__content}>{children}</span>
            </button>
        );
    },
);

Button.displayName = 'Button';

export default Button;
