// components/SimpleModal.tsx
'use client';

import Button from '../button/Button';
import { CartPizza } from '../card/Card';
import Checkbox from '../checkbox/Checkbox';
import Input from '../input/Input';
import ModalCard from '../modal-card/ModalCard';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    selected: CartPizza[];
    onRemove: (id: string) => void;
    onQuantityChange: (id: string, quantity: number) => void;
}

export default function Modal({
    isOpen,
    onClose,
    selected,
    onRemove,
    onQuantityChange,
}: ModalProps) {
    if (!isOpen) return null;

    const handleBackdropClick = () => {
        onClose();
    };

    const handleModalClick = (e: React.MouseEvent) => {
        e.stopPropagation();
    };

    const calculateTotalPrice = (pizzas: CartPizza[]): number => {
        return pizzas.reduce((total, pizza) => {
            return total + pizza.price * pizza.quantity;
        }, 0);
    };

    return (
        <div
            className="fixed inset-0 z-9999 flex items-center justify-center bg-black/90 p-4"
            onClick={handleBackdropClick}
        >
            <div
                className="bg-white rounded-xl shadow-lg max-w-lg w-full"
                onClick={handleModalClick}
            >
                <div className="flex justify-end p-2">
                    <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
                        ✕
                    </button>
                </div>
                <div className="px-8 pb-8">
                    <span className="lg:text-[32px] md:text-[28px] text-[24px] font-black">
                        Ваш заказ
                    </span>
                    <div>
                        {selected.map(pizza => (
                            <ModalCard
                                key={pizza.id}
                                pizza={pizza}
                                onRemove={onRemove}
                                onQuantityChange={onQuantityChange}
                            />
                        ))}
                    </div>
                    <div className="flex justify-end items-center gap-[20]">
                        <span className="lg:text-[18px] md:text-[14px] text-[14px] font-black">
                            Сумма заказа:
                        </span>
                        <span className="lg:text-[32px] md:text-[28px] text-[24px] font-black">
                            {calculateTotalPrice(selected)} руб
                        </span>
                    </div>
                    <div className="flex flex-col">
                        <span className="lg:text-[18px] md:text-[14px] text-[8px] font-black">
                            Контакты
                        </span>
                        <div className="flex justify-between">
                            <Input placeholder="Ваше имя" label="Ваше имя" />
                            <Input placeholder="Телефон" label="Телефон" />
                        </div>
                        <Input fullWidth placeholder="Адрес доставки" label="Адрес доставки" />
                    </div>
                    <div className="flex flex-col gap-[14] mt-8">
                        <span className="lg:text-[18px] md:text-[14px] text-[8px] font-black">
                            Способ оплаты
                        </span>
                        <div className="flex flex-col gap-4">
                            <Checkbox label="Оплата наличными или картой курьеру" />
                            <Checkbox label="Оплата картой онлайн на сайте" />
                        </div>
                    </div>
                    <Button className="mt-8">Оформить заказ</Button>
                    <div className="flex mt-8">
                        <span className="lg:text-[12px] md:text-[8px] text-[8px] text-[#848A9A]">
                            Нажимая кнопку «Оформить заказ» вы соглашаетесь с политикой
                            конфиденциальности
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}
