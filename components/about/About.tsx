'use client';

import Image from 'next/image';

const About = () => {
    return (
        <section className="flex flex-col lg:gap-[30] md:gap-[16] gap-[20] justify-center items-center my-40">
            <div className="flex flex-row md:items-center lg:gap-[32px] md:gap-[41px] gap-[16px]">
                <div className="relative w-[77px] h-[77px] md:w-[243px] md:h-[243px] lg:w-[304px] lg:h-[304px]">
                    <Image
                        className="lg:rounded-[130px] md:rounded-[110px] rounded-[33px]"
                        fill
                        src={'/images/traditions.png'}
                        alt="Традиции"
                    />
                </div>
                <div className="flex flex-col basis-1/3">
                    <span className="lg:text-[32px] md:text-[24px] text-[20px] font-black">
                        Изготавливаем пиццу по своим рецептам в лучших традициях
                    </span>
                    <span className="font-roboto font-normal text-[12px] md:text-[14px] lg:text-[14px]">
                        Наша пицца получается сочной, вкусной и главное хрустящей с нежной и
                        аппетитной начинкой, готовим по своим итальянским рецептам
                    </span>
                </div>
            </div>
            <div className="flex md:flex-row-reverse md:items-center lg:gap-[32px] md:gap-[41px] gap-[16px]">
                <div className="relative w-[77px] h-[77px] md:w-[243px] md:h-[243px] lg:w-[304px] lg:h-[304px]">
                    <Image
                        className="lg:rounded-[130px] md:rounded-[110px] rounded-[33px]"
                        fill
                        src={'/images/fresh.png'}
                        alt="Традиции"
                    />
                </div>
                <div className="flex flex-col basis-1/3">
                    <span className="lg:text-[32px] md:text-[24px] text-[20px] font-black">
                        Используем только свежие ингридиенты
                    </span>
                    <span className="font-roboto font-normal text-[12px] md:text-[14px] lg:text-[14px]">
                        Ежедневно заготавливаем продукты и овощи для наших пицц, соблюдаем все сроки
                        хранения
                    </span>
                </div>
            </div>
            <div className="flex flex-row md:items-center lg:gap-[32px] md:gap-[41px] gap-[16px]">
                <div className="relative w-[77px] h-[77px] md:w-[243px] md:h-[243px] lg:w-[304px] lg:h-[304px]">
                    <Image
                        className="lg:rounded-[130px] md:rounded-[110px] rounded-[33px]"
                        fill
                        src={'/images/need_for_speed.png'}
                        alt="Традиции"
                    />
                </div>
                <div className="flex flex-col basis-1/3">
                    <span className="lg:text-[32px] md:text-[24px] text-[20px] font-black">
                        Доставка в течение 60 минут или заказ за нас счёт
                    </span>
                    <span className="font-roboto font-normal text-[12px] md:text-[14px] lg:text-[14px]">
                        Все наши курьеры - фанаты серии Need for Speed и призеры гонок World Rally
                        Championship и World Superbike во всех категориях
                    </span>
                </div>
            </div>
        </section>
    );
};

export default About;
