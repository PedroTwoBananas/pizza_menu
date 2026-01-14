'use client';

import { forwardRef, useId } from 'react';
import styles from './Checkbox.module.scss';
import { createBem } from '@/utiles/bem';
import { cn } from '@/utiles/cn';

const bem = createBem('checkbox', styles);

export interface CheckboxProps extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    'type' | 'className'
> {
    label?: string;
    className?: string;
    containerClassName?: string;
    labelClassName?: string;
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
    (
        {
            label,
            disabled = false,
            className,
            containerClassName,
            labelClassName,
            id: propId,
            checked,
            onChange,
            ...props
        },
        ref,
    ) => {
        const generatedId = useId();
        const id = propId || generatedId;

        const bemClasses = cn(bem(), disabled && bem(null, 'disabled'), className);

        const containerClasses = cn(bem('container'), containerClassName);

        const labelClasses = cn(
            bem('label'),
            'flex items-center gap-3',
            disabled ? 'cursor-not-allowed' : 'cursor-pointer',
            labelClassName,
        );

        return (
            <div className={containerClasses}>
                <input
                    ref={ref}
                    id={id}
                    type="checkbox"
                    className={cn('sr-only', bemClasses)}
                    disabled={disabled}
                    checked={checked}
                    onChange={onChange}
                    {...props}
                />

                <label htmlFor={id} className={labelClasses}>
                    <span
                        className={cn(
                            bem('box'),
                            'relative w-6 h-6 flex items-center justify-center',
                            'border-2 rounded-full transition-all duration-200',
                            checked
                                ? disabled
                                    ? 'border-gray-300'
                                    : 'border-black'
                                : 'border-gray-300',
                            checked && !disabled && 'bg-gray-100',
                            disabled && 'bg-gray-100',
                            !disabled && 'hover:border-black',
                            'focus-within:ring-2 focus-within:ring-red-500 focus-within:ring-offset-2',
                        )}
                    >
                        <span
                            className={cn(
                                bem('inner-circle'),
                                'w-3 h-3 rounded-full transition-all duration-200',
                                checked
                                    ? disabled
                                        ? 'bg-gray-400 opacity-100 scale-100'
                                        : 'bg-red-600 opacity-100 scale-100'
                                    : 'bg-transparent opacity-0 scale-0',
                            )}
                        />
                    </span>

                    {label && (
                        <span className="flex-1">
                            <span
                                className={cn(
                                    bem('text'),
                                    disabled ? 'text-[#B2B2B2]' : 'text-black',
                                    !disabled && 'group-hover:text-black',
                                )}
                            >
                                {label}
                            </span>
                        </span>
                    )}
                </label>
            </div>
        );
    },
);

Checkbox.displayName = 'Checkbox';

export default Checkbox;
