'use client';
import Button from '../button/Button';
import Image from 'next/image';
const Main = () => {
    return (
        <section>
            <div className="flex flex-col-reverse md:flex-row items-center  pt-20 sm:pt-28 lg:pt-32">
                <div className="flex flex-col gap-[32]">
                    <div className="flex flex-col gap-[12]">
                        <span className="lg:text-[72px] md:text-[52px] text-[40px] font-black whitespace-nowrap">
                            Пицца на заказ
                        </span>
                        <span className="font-roboto font-normal lg:text-[24px] md:text-[18px] text-[16px]">
                            Бесплатная и быстрая доставка за час
                            <br /> в любое удобное для вас время
                        </span>
                    </div>
                    <Button>Выбрать пиццу</Button>
                </div>
                <div className="relative z-1 left-7 md:left-13 lg:left-60 w-[320px] h-[200px] md:w-[500px] md:h-[315px] lg:w-[1007px] lg:h-[630px]">
                    <Image fill src={'/images/main.png'} alt={'Заказать пиццу'} />
                </div>
            </div>
            <div className="flex flex-col-reverse sm:flex-row justify-between gap-[32] mt-[60px] md:mt-[50px] lg:mt-[70px]">
                <div className="flex flex-col gap-[12]">
                    <div className="relative w-[288px] h-[171px] md:w-[236px] md:h-[140px] lg:w-[416px] lg:h-[247px]">
                        <Image
                            fill
                            src={'/images/slide1.png'}
                            alt={'Закажи 2 пиццы – 3-я в подарок'}
                        />
                    </div>
                    <div className="flex flex-col gap-[14]">
                        <span className="lg:text-[24px] md:text-[20px] text-[20px] font-black">
                            Закажи 2 пиццы – 3-я в подарок
                        </span>
                        <span>При заказе 2-х больших пицц – средняя пицца в подарок</span>
                    </div>
                </div>
                <div className="flex flex-col gap-[12]">
                    <div className="relative w-[288px] h-[171px] md:w-[236px] md:h-[140px] lg:w-[416px] lg:h-[247px]">
                        <div className="relative w-[288px] h-[171px] md:w-[236px] md:h-[140px] lg:w-[416px] lg:h-[247px]">
                            <Image fill src={'/images/slide2.png'} alt={'Напиток в подарок'} />
                        </div>
                    </div>
                    <div className="flex flex-col gap-[14]">
                        <span className="lg:text-[24px] md:text-[20px] text-[20px] font-black">
                            Напиток в подарок
                        </span>
                        <span>Скидка на заказ от 3 000 рублей + напиток в подарок</span>
                    </div>
                </div>
                <div className="flex flex-col gap-[12]">
                    <div className="relative w-[288px] h-[171px] md:w-[236px] md:h-[140px] lg:w-[416px] lg:h-[247px]">
                        <div className="relative w-[288px] h-[171px] md:w-[236px] md:h-[140px] lg:w-[416px] lg:h-[247px]">
                            <Image fill src={'/images/slide3.png'} alt={'25% при первом заказе'} />
                        </div>
                    </div>
                    <div className="flex flex-col gap-[14]">
                        <span className="lg:text-[24px] md:text-[20px] text-[20px] font-black">
                            25% при первом заказе
                        </span>
                        <span>Скидка новым клиентам!</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Main;
