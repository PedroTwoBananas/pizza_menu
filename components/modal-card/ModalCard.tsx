'use client';

import { CartPizza } from '../card/Card';
import Image from 'next/image';
import Counter from '../counter/Counter';
import Input from '../input/Input';
import Checkbox from '../checkbox/Checkbox';
import Button from '../button/Button';

interface ModalCardProps {
    pizza: CartPizza;
    onRemove: (id: string) => void;
    onQuantityChange: (id: string, quantity: number) => void;
}

export default function ModalCard({ pizza, onRemove, onQuantityChange }: ModalCardProps) {
    const handleCounterChange = (newQuantity: number) => {
        if (newQuantity <= 0) {
            onRemove(pizza.id);
        } else {
            onQuantityChange(pizza.id, newQuantity);
        }
    };
    return (
        <div className="flex justify-between items-center gap-3 p-3 border-b border-gray-100 hover:bg-gray-50 transition-colors relative">
            <button
                onClick={() => {
                    onRemove(pizza.id);
                }}
                className="absolute -top-1 -right-1 w-9 h-9 text-[#A9A9A9] rounded-full flex items-center justify-center text-md"
                aria-label="Удалить"
            >
                ×
            </button>
            <div className="flex flex-row items-center gap-[10]">
                <div className="relative w-16 h-16 flex-shrink-0">
                    <Image
                        src={pizza.image}
                        alt={pizza.title}
                        fill
                        className="object-cover"
                        sizes="77px"
                    />
                </div>
                <div className="flex flex-col">
                    <h4 className="font-semibold text-gray-900 truncate">{pizza.title}</h4>
                    <div className="text-sm text-gray-600">{pizza.size} см</div>
                </div>
            </div>
            <div className="flex flex-row items-center gap-[50]">
                <Counter min={1} value={pizza.quantity} onChange={handleCounterChange} />
                <div className="flex items-center justify-between">
                    <div className="font-semibold text-gray-900">
                        {pizza.price * pizza.quantity} руб
                    </div>
                </div>
            </div>
        </div>
    );
}
