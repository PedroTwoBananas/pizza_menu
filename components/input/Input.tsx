'use client';

import { forwardRef, useId } from 'react';
import styles from './Input.module.scss';
import { createBem } from '@/utiles/bem';
import { cn } from '@/utiles/cn';

const bem = createBem('input', styles);

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'className'> {
    fullWidth?: boolean;
    error?: boolean;
    label?: string;
    helperText?: string;
    required?: boolean;
    className?: string;
    containerClassName?: string;
    labelClassName?: string;
    helperClassName?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
    (
        {
            fullWidth = false,
            error = false,
            disabled = false,
            label,
            helperText,
            required = false,
            type = 'text',
            placeholder,
            className,
            containerClassName,
            labelClassName,
            helperClassName,
            id: propId,
            ...props
        },
        ref,
    ) => {
        const generatedId = useId();
        const id = propId || generatedId;

        const baseClasses = [
            'transition-all duration-200',
            'border-2 border-gray-200',
            'rounded-md',
            'px-2 py-2',
            fullWidth && 'w-full',
            className,
        ]
            .filter(Boolean)
            .join(' ');

        const bemClasses = [
            bem(),
            fullWidth && bem(null, 'fullWidth'),
            error && bem(null, 'error'),
            disabled && bem(null, 'disabled'),
            required && bem(null, 'required'),
        ]
            .filter(Boolean)
            .join(' ');

        const combinedClasses = cn(baseClasses, bemClasses, className);

        const containerClasses = cn(bem('container'), fullWidth && 'w-full', containerClassName);

        const labelClasses = cn(bem('label'), 'block text-sm', labelClassName);

        const helperClasses = [bem('helper'), 'text-xs mt-1', helperClassName]
            .filter(Boolean)
            .join(' ');

        const wrapperClasses = bem('wrapper');

        return (
            <div className={containerClasses}>
                <div className={wrapperClasses}>
                    <input
                        ref={ref}
                        id={id}
                        type={type}
                        className={combinedClasses}
                        disabled={disabled}
                        placeholder={placeholder || ' '}
                        aria-invalid={error}
                        aria-describedby={helperText ? `${id}-helper` : undefined}
                        aria-required={required}
                        data-state={error ? 'error' : 'default'}
                        {...props}
                    />

                    {label && (
                        <label htmlFor={id} className={labelClasses}>
                            {label}
                            {required && <span className="text-red-500 ml-1">*</span>}
                        </label>
                    )}
                </div>

                {helperText && (
                    <div
                        id={`${id}-helper`}
                        className={helperClasses}
                        role={error ? 'alert' : 'note'}
                    >
                        {helperText}
                    </div>
                )}
            </div>
        );
    },
);

Input.displayName = 'Input';

export default Input;
