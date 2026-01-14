'use client';

import Image from 'next/image';
import { cn } from '@/utiles/cn';
import { createBem } from '@/utiles/bem';
import styles from './Card.module.scss';
import Button from '../button/Button';
import Selector from '../selector/Selector';
import { useState, useRef } from 'react';

const bem = createBem('card', styles);

export type ProductSize = '20' | '30' | '40';
export type ProductType = 'hot' | 'vegan' | 'cheese' | 'meat';

export interface Product {
    id: number;
    /** Название продукта */
    title: string;
    /** Описание продукта */
    subtitle: string;
    /** Доступные размеры в см */
    size: ProductSize[];
    /** Цены для каждого размера в порядке [20см, 30см, 40см] */
    price: [number, number, number];
    /** Тип продукта */
    type: ProductType;
    /** URL изображения */
    image: string;
    /** Alt текст для изображения */
    imageAlt?: string;
}

export interface CartPizza {
    id: string;
    title: string;
    subtitle: string;
    size: ProductSize;
    price: number;
    image: string;
    quantity: number;
    addedAt: Date;
}

export interface CardProps {
    /** Данные продукта */
    product: Product;
    /** Функция для добавления пиццы в корзину */
    setPizzas?: React.Dispatch<React.SetStateAction<CartPizza[]>>;
    /** Текст кнопки */
    buttonText?: string;
    /** Заблокирована ли карточка */
    disabled?: boolean;
    /** Показывать иконку типа продукта */
    showTypeIcon?: boolean;
    /** Ширина карточки */
    width?: 'sm' | 'md' | 'lg' | 'auto' | string;
    /** Высота карточки */
    height?: 'sm' | 'md' | 'lg' | 'auto' | string;
    /** Выравнивание содержимого по горизонтали */
    align?: 'left' | 'center' | 'right';
    /** Отступы карточки */
    padding?: 'none' | 'sm' | 'md' | 'lg' | 'custom';
    /** Дополнительные классы */
    className?: string;
    /** Класс для контейнера */
    containerClassName?: string;
    /** Класс для изображения */
    imageClassName?: string;
    /** Класс для заголовка */
    titleClassName?: string;
    /** Класс для подзаголовка */
    subtitleClassName?: string;
    /** Класс для селектора */
    selectorClassName?: string;
    /** Класс для цены */
    priceClassName?: string;
    /** Класс для кнопки */
    buttonClassName?: string;
    /** Дополнительные классы для иконки типа */
    typeIconClassName?: string;
}

export const Card = ({
    product,
    buttonText = 'В корзину',
    setPizzas,
    disabled = false,
    showTypeIcon = true,
    width = 'sm',
    height = 'auto',
    align = 'center',
    padding = 'md',
    className,
    containerClassName,
    imageClassName,
    titleClassName,
    subtitleClassName,
    priceClassName,
    buttonClassName,
    typeIconClassName,
}: CardProps) => {
    const [selectedSize, setSelectedSize] = useState<ProductSize>('30');
    const [isHovered, setIsHovered] = useState(false);
    const [imageChanging, setImageChanging] = useState<'up' | 'down' | null>(null);
    const imageRef = useRef<HTMLDivElement>(null);

    const handleSizeChange = (sizeStr: string) => {
        const size = sizeStr as ProductSize;
        if (size === selectedSize) return;

        const currentIndex = product.size.indexOf(selectedSize);
        const newIndex = product.size.indexOf(size);
        const direction = newIndex > currentIndex ? 'up' : 'down';

        setImageChanging(direction);

        setTimeout(() => {
            setSelectedSize(size);
            setTimeout(() => {
                setImageChanging(null);
            }, 300);
        }, 50);
    };

    const getImageScale = (size: ProductSize): number => {
        switch (size) {
            case '20':
                return 0.85;
            case '30':
                return 1.0;
            case '40':
                return 1.16;
            default:
                return 1.0;
        }
    };

    const getTypeIcon = (type: ProductType): { src: string; alt: string } => {
        const icons: Record<ProductType, { src: string; alt: string }> = {
            hot: {
                src: '/icons/hot.svg',
                alt: 'Острое',
            },
            vegan: {
                src: '/icons/vegan.svg',
                alt: 'Веганское',
            },
            cheese: {
                src: '/icons/cheese.svg',
                alt: 'Сырное',
            },
            meat: {
                src: '/icons/meat.svg',
                alt: 'Мясное',
            },
        };
        return icons[type];
    };

    const getPriceForSize = (size: ProductSize): number => {
        const sizeIndex = product.size.indexOf(size);
        return product.price[sizeIndex];
    };

    const currentPrice = getPriceForSize(selectedSize);

    const formatPrice = (price: number): string => {
        return new Intl.NumberFormat('ru-RU').format(price);
    };

    const generatePizzaId = (title: string, size: ProductSize): string => {
        return `${title.toLowerCase().replace(/\s+/g, '-')}-${size}`;
    };

    const handleAddToCart = () => {
        if (disabled || !setPizzas) return;

        const pizzaId = generatePizzaId(product.title, selectedSize);

        setPizzas(prevPizzas => {
            const existingPizzaIndex = prevPizzas.findIndex(pizza => pizza.id === pizzaId);

            if (existingPizzaIndex !== -1) {
                const updatedPizzas = [...prevPizzas];
                updatedPizzas[existingPizzaIndex] = {
                    ...updatedPizzas[existingPizzaIndex],
                    quantity: updatedPizzas[existingPizzaIndex].quantity + 1,
                };
                return updatedPizzas;
            } else {
                const newPizza: CartPizza = {
                    id: pizzaId,
                    title: product.title,
                    subtitle: product.subtitle,
                    size: selectedSize,
                    price: currentPrice,
                    image: product.image,
                    quantity: 1,
                    addedAt: new Date(),
                };
                return [...prevPizzas, newPizza];
            }
        });
    };

    const widthClasses = {
        sm: 'w-64 min-w-64 max-w-64',
        md: 'w-80 min-w-80 max-w-80',
        lg: 'w-96 min-w-96 max-w-96',
        auto: 'w-auto min-w-64',
    };

    const heightClasses = {
        sm: 'h-96 min-h-96',
        md: 'h-[28rem] min-h-[28rem]',
        lg: 'h-[32rem] min-h-[32rem]',
        auto: 'h-auto min-h-96',
    };

    const alignClasses = {
        left: 'items-start text-left',
        center: 'items-center text-center',
        right: 'items-end text-right',
    };

    const paddingClasses = {
        none: 'p-0',
        sm: 'p-3',
        md: 'py-10 px-5',
        lg: 'p-8',
        custom: '',
    };

    const widthClass =
        typeof width === 'string' && width in widthClasses
            ? widthClasses[width as keyof typeof widthClasses]
            : width;

    const heightClass =
        typeof height === 'string' && height in heightClasses
            ? heightClasses[height as keyof typeof heightClasses]
            : height;

    const alignClass = alignClasses[align];
    const paddingClass = paddingClasses[padding];

    const titleColor = isHovered ? 'text-[#E52D2D]' : 'text-black';

    const currentScale = getImageScale(selectedSize);

    const typeIcon = getTypeIcon(product.type);

    return (
        <article
            className={cn(
                bem(),
                'flex flex-col bg-white rounded-sm overflow-hidden transition-all duration-300 shadow-[0_2px_5px_0_rgba(165,169,176,0.3)] hover:shadow-[0_2px_10px_0_rgba(165,169,176,0.5)] relative',
                widthClass,
                heightClass,
                alignClass,
                paddingClass,
                className,
            )}
            onMouseEnter={() => !disabled && setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {showTypeIcon && !disabled && (
                <div
                    className={cn(
                        'absolute top-2 left-2 z-10 transition-all duration-300',
                        isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-90',
                    )}
                >
                    <div
                        className={cn(
                            'w-10 h-10 flex items-center justify-center rounded-br-sm',
                            'bg-white/90 backdrop-blur-sm',
                            typeIconClassName,
                        )}
                    >
                        <div
                            className={cn(
                                'w-5 h-5 flex items-center justify-center transition-all duration-300',
                                isHovered ? 'opacity-100' : 'opacity-0',
                            )}
                        >
                            <div className="relative w-full h-full">
                                <div
                                    className={cn(
                                        'absolute inset-0 flex items-center justify-center',
                                    )}
                                ></div>

                                <Image
                                    src={typeIcon.src}
                                    alt={typeIcon.alt}
                                    width={20}
                                    height={20}
                                    className={cn('w-full h-full')}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <div className={cn(bem('container'), 'flex flex-col flex-1', containerClassName)}>
                <div
                    className={cn(
                        bem('image-container'),
                        'relative flex-shrink-0 mx-auto my-6',
                        'w-[183px] h-[183px] min-w-[183px] min-h-[183px]',
                        'flex items-center justify-center',
                        imageClassName,
                    )}
                >
                    <div
                        ref={imageRef}
                        className={cn(
                            'relative w-full h-full',
                            'flex items-center justify-center',
                            'transition-all duration-300 ease-in-out',
                            imageChanging && 'opacity-70',
                            imageChanging === 'up' && 'scale-95',
                            imageChanging === 'down' && 'scale-105',
                        )}
                        style={{
                            transform: `scale(${currentScale})`,
                        }}
                    >
                        <Image
                            src={product.image}
                            alt={product.imageAlt || product.title}
                            fill
                            sizes="183px"
                            className={cn('object-contain', 'transition-all duration-300')}
                            priority={false}
                        />
                    </div>
                </div>

                <div
                    className={cn(
                        bem('content'),
                        'flex flex-col flex-1 px-5',
                        align === 'center' && 'justify-center',
                        align === 'left' && 'justify-start',
                        align === 'right' && 'justify-end',
                    )}
                >
                    <div
                        className={cn(
                            'flex flex-col mb-4',
                            align === 'center' && 'items-center',
                            align === 'right' && 'items-end',
                        )}
                    >
                        <h3
                            className={cn(
                                bem('title'),
                                'text-xl font-bold font-alegreya mb-2 transition-colors duration-300',
                                titleColor,
                                titleClassName,
                            )}
                        >
                            {product.title}
                        </h3>
                        {product.subtitle && (
                            <p
                                className={cn(
                                    bem('subtitle'),
                                    'text-xs text-[#848A9A] font-roboto leading-relaxed max-w-[90%]',
                                    align === 'center' && 'mx-auto',
                                    subtitleClassName,
                                )}
                            >
                                {product.subtitle}
                            </p>
                        )}
                    </div>

                    <div
                        className={cn(
                            bem('selector-wrapper'),
                            'mb-6',
                            align === 'center' && 'flex justify-center',
                            align === 'right' && 'flex justify-end',
                        )}
                    >
                        <Selector
                            options={product.size}
                            value={selectedSize}
                            onChange={handleSizeChange}
                            label="Размер, см:"
                            disabled={disabled}
                            containerClassName={cn(
                                align === 'center' && 'flex flex-col items-center',
                                align === 'right' && 'flex flex-col items-end',
                            )}
                            labelClassName={cn(
                                'mb-2',
                                align === 'center' && 'text-center',
                                align === 'right' && 'text-right',
                            )}
                        />
                    </div>
                    <div
                        className={cn(
                            bem('price-container'),
                            'flex items-baseline gap-1 mb-6',
                            align === 'center' && 'justify-center',
                            align === 'right' && 'justify-end',
                            priceClassName,
                        )}
                    >
                        <span className={cn(bem('price'), 'text-2xl font-bold text-black')}>
                            {`от ${formatPrice(currentPrice)} руб.`}
                        </span>
                    </div>

                    <div
                        className={cn(
                            bem('button-container'),
                            'mt-auto',
                            align === 'center' && 'flex justify-center',
                            align === 'right' && 'flex justify-end',
                        )}
                    >
                        <Button
                            onClick={handleAddToCart}
                            disabled={disabled}
                            className={cn('w-full max-w-[200px]', bem('button'), buttonClassName)}
                        >
                            {buttonText}
                        </Button>
                    </div>
                </div>
            </div>
        </article>
    );
};

export default Card;
