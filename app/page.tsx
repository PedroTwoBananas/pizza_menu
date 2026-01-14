'use client';
import About from '@/components/about/About';
import { CartPizza } from '@/components/card/Card';
import Description from '@/components/description/Description';
import Footer from '@/components/footer/Footer';
import Header from '@/components/header/Header';
import Main from '@/components/main/Main';
import PizzaList from '@/components/pizza-list/PizzaList';
import { useState } from 'react';
import Modal from '@/components/modal/Modal';

export default function Home() {
    const [selectedPizza, setSelectedPizzas] = useState<CartPizza[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleRemovePizza = (id: string) => {
        setSelectedPizzas(prev => prev.filter(item => item.id !== id));
    };

    const handleQuantityChange = (id: string, quantity: number) => {
        setSelectedPizzas(prev =>
            prev.map(item => (item.id === id ? { ...item, quantity } : item)),
        );
    };

    // const [selectedSize, setSelectedSize] = useState('30');
    // const [disabled, setDisabled] = useState(false);
    // const [selectedMethod, setSelectedMethod] = useState<'cash' | 'card'>('cash');
    // const [quantity, setQuantity] = useState(1);
    // const handleMethodChange = (method: 'cash' | 'card') => {
    //     setSelectedMethod(method);
    // };

    return (
        <div className="px-4 sm:px-6 lg:px-0">
            <Modal
                selected={selectedPizza}
                isOpen={isModalOpen}
                onRemove={handleRemovePizza}
                onQuantityChange={handleQuantityChange}
                onClose={() => setIsModalOpen(false)}
            />
            <Header setOpen={setIsModalOpen} />
            <Main />
            <PizzaList setPizza={setSelectedPizzas} />
            <Description />
            <About />
            <Footer />
        </div>
    );
}
