'use client';
import { pizzas } from '@/app/pizza';
import Card, { CartPizza } from '../card/Card';
import { Dispatch, SetStateAction, useState } from 'react';

interface PizzaListProps {
    setPizza: Dispatch<SetStateAction<CartPizza[]>>;
}
type PizzaType = 'all' | 'hot' | 'meat' | 'cheese' | 'vegan';

const PizzaList = ({ setPizza }: PizzaListProps) => {
    const [pizzaList, setPizzaList] = useState(pizzas);
    const [activeFilter, setActiveFilter] = useState<PizzaType>('all');

    const filterPizzas = (type: PizzaType) => {
        setActiveFilter(type);

        if (type === 'all') {
            setPizzaList(pizzas);
        } else {
            const filtered = pizzas.filter(pizza => pizza.type === type);
            setPizzaList(filtered);
        }
    };
    return (
        <section className="flex flex-col lg:my-40 md:my-20 my-10">
            <div className="flex flex-col items-center gap-[20]">
                <span className="lg:text-[52px] md:text-[40px] text-[28px] font-black">
                    Выберите пиццу
                </span>
                <div className="flex flex-row gap-[20] mb-10">
                    <a
                        className={`cursor-pointer ${activeFilter === 'all' ? 'text-[#E52D2D]' : 'text-[#000000]'} lg:text-[18px] md:text-[16px] font-black hover:text-[#E52D2D] transition-colors flex items-center space-x-2 group`}
                        onClick={() => filterPizzas('all')}
                    >
                        Все
                    </a>
                    <a
                        className={`cursor-pointer ${activeFilter === 'hot' ? 'text-[#E52D2D]' : 'text-[#000000]'} lg:text-[18px] md:text-[16px] font-black hover:text-[#E52D2D] transition-colors flex items-center space-x-2 group`}
                        onClick={() => filterPizzas('hot')}
                    >
                        Острые
                    </a>
                    <a
                        className={`cursor-pointer ${activeFilter === 'meat' ? 'text-[#E52D2D]' : 'text-[#000000]'} lg:text-[18px] md:text-[16px] font-black hover:text-[#E52D2D] transition-colors flex items-center space-x-2 group`}
                        onClick={() => filterPizzas('meat')}
                    >
                        Мясные
                    </a>
                    <a
                        className={`cursor-pointer ${activeFilter === 'cheese' ? 'text-[#E52D2D]' : 'text-[#000000]'} lg:text-[18px] md:text-[16px] font-black hover:text-[#E52D2D] transition-colors flex items-center space-x-2 group`}
                        onClick={() => filterPizzas('cheese')}
                    >
                        Сырные
                    </a>
                    <a
                        className={`cursor-pointer ${activeFilter === 'vegan' ? 'text-[#E52D2D]' : 'text-[#000000]'} lg:text-[18px] md:text-[16px] font-black hover:text-[#E52D2D] transition-colors flex items-center space-x-2 group`}
                        onClick={() => filterPizzas('vegan')}
                    >
                        Веганские
                    </a>
                </div>
            </div>
            <div className="w-full flex lg:gap-x-[120] md:gap-x-[60] lg:gap-y-[32] gap-y-[32] gap-y-[12] flex-wrap justify-center md:grid md:grid-cols-3 lg:grid lg:grid-cols-4">
                {pizzaList.map(product => (
                    <Card key={product.id} product={product} setPizzas={setPizza} />
                ))}
            </div>
        </section>
    );
};

export default PizzaList;
