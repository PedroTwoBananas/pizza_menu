'use client';

import { forwardRef, useId } from 'react';
import styles from './Counter.module.scss';
import { createBem } from '@/utiles/bem';
import { cn } from '@/utiles/cn';

const bem = createBem('counter', styles);

export interface CounterProps {
    label?: string;
    min?: number;
    max?: number;
    step?: number;
    value: number;
    onChange: (value: number) => void;
    className?: string;
    containerClassName?: string;
    labelClassName?: string;
    inputClassName?: string;
    buttonClassName?: string;
    disabled?: boolean;
    fullWidth?: boolean;
    id?: string;
}

const Counter = forwardRef<HTMLDivElement, CounterProps>(
    (
        {
            label,
            min = 1,
            max = 99,
            step = 1,
            value,
            onChange,
            className,
            containerClassName,
            labelClassName,
            inputClassName,
            buttonClassName,
            disabled = false,
            fullWidth = false,
            id: propId,
            ...props
        },
        ref,
    ) => {
        const generatedId = useId();
        const id = propId || generatedId;

        const handleDecrement = () => {
            const newValue = value - step;
            // Всегда вызываем onChange, чтобы родительский компонент мог решить что делать
            onChange(Math.max(min, newValue));
        };

        const handleIncrement = () => {
            const newValue = value + step;
            onChange(Math.min(max, newValue));
        };

        const isDecrementDisabled = disabled || value <= min;
        const isIncrementDisabled = disabled || value >= max;

        const bemClasses = cn(
            bem(),
            disabled && bem(null, 'disabled'),
            fullWidth && bem(null, 'fullWidth'),
            className,
        );

        const containerClasses = cn(
            bem('container'),
            bemClasses,
            fullWidth && 'w-full',
            containerClassName,
        );

        const labelClasses = cn(
            bem('label'),
            'block font-medium mb-2 text-gray-800 text-sm',
            disabled && 'text-gray-400',
            labelClassName,
        );

        const wrapperClasses = cn(
            bem('wrapper'),
            'flex items-center justify-center gap-3',
            fullWidth && 'w-full',
        );

        const buttonBaseClasses = cn(
            bem('button'),
            'flex items-center justify-center',
            'w-6 h-6 rounded-full border-none',
            'transition-all duration-200',
            'focus:outline-none focus:ring-1 focus:ring-red-300',
            buttonClassName,
        );

        const decrementButtonClasses = cn(
            buttonBaseClasses,
            bem('button', 'decrement'),
            isDecrementDisabled
                ? 'bg-[#EEF0F3] cursor-not-allowed'
                : 'bg-[#C5CBD5] hover:bg-[#E52D2D] active:bg-[#E52D2D]',
            'active:scale-95',
        );

        const incrementButtonClasses = cn(
            buttonBaseClasses,
            bem('button', 'increment'),
            isIncrementDisabled
                ? 'bg-[#EEF0F3] cursor-not-allowed'
                : 'bg-[#C5CBD5] hover:bg-[#E52D2D] active:bg-[#E52D2D]',
            'active:scale-95',
        );

        const inputClasses = cn(
            bem('input'),
            'w-15 h-10 text-center text-lg font-bold text-gray-900',
            'bg-white border border-[#C4C7CA] rounded-md',
            'outline-none select-none cursor-default',
            'px-2',
            disabled && 'text-gray-400 bg-gray-50',
            inputClassName,
        );

        return (
            <div ref={ref} id={id} className={containerClasses} {...props}>
                {label && (
                    <label htmlFor={`${id}-input`} className={labelClasses}>
                        {label}
                    </label>
                )}

                <div className={wrapperClasses}>
                    <button
                        type="button"
                        className={decrementButtonClasses}
                        onClick={handleDecrement}
                        disabled={isDecrementDisabled}
                        aria-label="Уменьшить"
                    >
                        <span className={bem('icon', 'minus')}>
                            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none">
                                <path
                                    d="M6 12H18"
                                    stroke="white" // Всегда белый цвет
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </span>
                    </button>

                    <div className="relative">
                        <input
                            id={`${id}-input`}
                            type="text"
                            readOnly
                            value={value}
                            className={inputClasses}
                            aria-label={label || 'Количество'}
                            tabIndex={-1}
                        />
                    </div>

                    <button
                        type="button"
                        className={incrementButtonClasses}
                        onClick={handleIncrement}
                        disabled={isIncrementDisabled}
                        aria-label="Увеличить"
                    >
                        <span className={bem('icon', 'plus')}>
                            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none">
                                <path
                                    d="M12 6V18M18 12H6"
                                    stroke="white" // Всегда белый цвет
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </span>
                    </button>
                </div>
            </div>
        );
    },
);

Counter.displayName = 'Counter';

export default Counter;
