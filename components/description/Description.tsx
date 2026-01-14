'use client';

import Image from 'next/image';

const Description = () => {
    return (
        <section className="flex flex-col lg:gap-[26] md:gap-[20] gap-[12] items-center bg-[#F8F6F3] -mx-6 md:-mx-10 lg:-mx-60 lg:py-15">
            <span className="lg:text-[52px] md:text-[40px] text-[28px] font-black whitespace-nowrap">
                Доставка и оплата
            </span>
            <div className="flex flex-col md:flex-row lg-flex-row gap-[12] md:gap-[32] lg:gap-[64] justify-between">
                <div className="flex md:flex-col lg:flex-row md:items-start items-center gap-[24] rounded-md bg-[#ffffff] shadow-[0_2px_5px_0_#C7C1A84D] lg:px-6 lg:py-8 md:px-5 md:px-6 px-4 py-5 max-w-[416]">
                    <div className="relative w-[48px] h-[48px] md:w-[56px] md:h-[56px] lg:w-[80px] lg:h-[80px] flex-shrink-0">
                        <Image
                            fill
                            src={'/images/call.png'}
                            alt="Заказ"
                            className="object-contain"
                            sizes="(max-width: 768px) 48px, (max-width: 1024px) 56px, 80px"
                        />
                    </div>
                    <div className="flex flex-col">
                        <span className="lg:text-[24px] md:text-[20px] text-[18px] font-black whitespace-nowrap">
                            Заказ
                        </span>
                        <span className="font-roboto font-normal text-[12px]">
                            После оформления заказа мы свяжемся с вами для уточнения деталей.
                        </span>
                    </div>
                </div>
                <div className="flex md:flex-col lg:flex-row md:items-start items-center gap-[24] rounded-md bg-[#ffffff] shadow-[0_2px_5px_0_#C7C1A84D] lg:px-6 lg:py-8 md:px-5 md:px-6 px-4 py-5 max-w-[416]">
                    <div className="relative w-[48px] h-[48px] md:w-[56px] md:h-[56px] lg:w-[80px] lg:h-[80px] flex-shrink-0">
                        <Image
                            fill
                            src={'/images/deliver.png'}
                            alt="Доставка"
                            className="object-contain"
                            sizes="(max-width: 768px) 48px, (max-width: 1024px) 56px, 80px"
                        />
                    </div>
                    <div className="flex flex-col">
                        <span className="lg:text-[24px] md:text-[20px] text-[18px] font-black whitespace-nowrap">
                            Доставка курьером
                        </span>
                        <span className="font-roboto font-normal text-[12px]">
                            Мы доставим вашу пиццу горячей. Бесплатная доставка по городу.
                        </span>
                    </div>
                </div>
                <div className="flex md:flex-col lg:flex-row md:items-start items-center gap-[24] rounded-md bg-[#ffffff] shadow-[0_2px_5px_0_#C7C1A84D] lg:px-6 lg:py-8 md:px-5 md:px-6 px-4 py-5 max-w-[416]">
                    <div className="relative w-[48px] h-[48px] md:w-[56px] md:h-[56px] lg:w-[80px] lg:h-[80px] flex-shrink-0">
                        <Image
                            fill
                            src={'/images/bill.png'}
                            alt="Оплата"
                            className="object-contain"
                            sizes="(max-width: 768px) 48px, (max-width: 1024px) 56px, 80px"
                        />
                    </div>
                    <div className="flex flex-col">
                        <span className="lg:text-[24px] md:text-[20px] text-[18px] font-black whitespace-nowrap">
                            Оплата
                        </span>
                        <span className="font-roboto font-normal text-[12px]">
                            Оплатить можно наличными или картой курьеру. И золотом тоже можно.
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Description;
