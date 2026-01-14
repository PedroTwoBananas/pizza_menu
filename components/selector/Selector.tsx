'use client';

import { forwardRef, useId } from 'react';
import styles from './Selector.module.scss';
import { createBem } from '@/utiles/bem';
import { cn } from '@/utiles/cn';

const bem = createBem('selector', styles);

export interface SelectorOption {
    value: string;
    label: string;
}

export interface SelectorProps {
    options: string[] | SelectorOption[];
    value: string;
    onChange: (value: string) => void;
    label?: string;
    disabled?: boolean;
    className?: string;
    containerClassName?: string;
    labelClassName?: string;
    optionClassName?: string;
    id?: string;
    name?: string;
}

const Selector = forwardRef<HTMLDivElement, SelectorProps>(
    (
        {
            options,
            value,
            onChange,
            label = 'Размер, см:',
            disabled = false,
            className,
            containerClassName,
            labelClassName,
            optionClassName,
            id: propId,
            name,
            ...props
        },
        ref,
    ) => {
        const generatedId = useId();
        const id = propId || generatedId;

        // Преобразуем строки в объекты Option если нужно
        const normalizedOptions: SelectorOption[] = options.map(option => {
            if (typeof option === 'string') {
                return {
                    value: option,
                    label: option,
                };
            }
            return option;
        });

        const handleOptionClick = (optionValue: string) => {
            if (disabled || optionValue === value) return;
            onChange(optionValue);
        };

        // БЭМ модификаторы
        const bemClasses = cn(disabled && bem(null, 'disabled'));

        // Основной контейнер
        const containerClasses = cn(
            bem('container'),
            'inline-flex flex-col items-center',
            bemClasses,
            containerClassName,
        );

        // Контейнер опций - без видимых разделителей
        const optionsContainerClasses = cn(
            bem('options-container'),
            'flex',
            'rounded-lg overflow-hidden',
        );

        // Скрытый input для формы
        const hiddenInputName = name || `selector-${id}`;

        return (
            <div ref={ref} id={id} className={cn(bem(), className)} {...props}>
                {/* Скрытый input для отправки формы */}
                <input type="hidden" name={hiddenInputName} value={value} />

                <div className={containerClasses}>
                    {/* Лейбл сверху */}
                    {label && (
                        <label
                            htmlFor={`${id}-selector`}
                            className={cn(
                                bem('label'),
                                'text-xs font-medium text-gray-700 mb-4',
                                disabled && 'text-gray-400',
                                labelClassName,
                            )}
                        >
                            {label}
                        </label>
                    )}

                    <div
                        id={`${id}-selector`}
                        className={optionsContainerClasses}
                        role="radiogroup"
                        aria-label={label || 'Выбор размера'}
                    >
                        {normalizedOptions.map((option, index) => {
                            const isSelected = option.value === value;
                            const isDisabled = disabled;

                            const optionClasses = cn(
                                bem('option'),
                                'flex items-center justify-center',
                                'w-[58px] h-[28px]',
                                'cursor-pointer transition-all duration-200',
                                'relative',
                                // Первый элемент
                                index === 0 && 'rounded-l-lg',
                                // Последний элемент
                                index === normalizedOptions.length - 1 && 'rounded-r-lg',
                                // Цвета - БЕЗ РАМОК
                                isSelected
                                    ? 'bg-white shadow-sm' // Только тень, нет рамки
                                    : 'bg-[#EFF0F1]',
                                // Disabled
                                isDisabled && 'opacity-60 cursor-not-allowed',
                                // Убираем все границы
                                'border-none',
                                optionClassName,
                            );

                            return (
                                <button
                                    key={option.value}
                                    type="button"
                                    className={optionClasses}
                                    onClick={() => handleOptionClick(option.value)}
                                    disabled={isDisabled}
                                    role="radio"
                                    aria-checked={isSelected}
                                    aria-label={`${label} ${option.label}`}
                                >
                                    {/* Число */}
                                    <span
                                        className={cn(
                                            bem('option-value'),
                                            'text-sm font-bold',
                                            isSelected ? 'text-gray-900' : 'text-gray-600',
                                        )}
                                    >
                                        {option.label}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>
        );
    },
);

Selector.displayName = 'Selector';

export default Selector;
