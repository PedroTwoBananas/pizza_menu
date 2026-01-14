'use client';

import Image from 'next/image';
import Link from 'next/link';

const Footer = () => {
    return (
        <footer>
            <div className="flex flex-col items-center lg:gap-[12] md:gap-[8] gap-[4] lg:mb-20 md:mb-10">
                <span className="lg:text-[32px] md:text-[24px] text-[28px] font-black">
                    Следите за нами в Instagram
                </span>
                <span className="lg:text-[24px] md:text-[20px] text-[16px] font-black text-[#848A9A]">
                    @pizzamenu
                </span>
            </div>
            <div className="flex flex-row flex-wrap lg:-mx-60 md:-mx-8 -mx-4">
                <div className="relative w-[160px] h-[160px] md:w-[278.6px] md:h-[278px] lg:w-[371.4px] lg:h-[371.4px]">
                    <Image fill src={'/images/inst01.png'} alt="inst01" />
                </div>

                <div className="relative w-[160px] h-[160px] md:w-[278.6px] md:h-[278px] lg:w-[371.4px] lg:h-[371.4px]">
                    <Image fill src={'/images/inst02.png'} alt="inst02" />
                </div>

                <div className="relative w-[160px] h-[160px] md:w-[278.6px] md:h-[278px] lg:w-[371.4px] lg:h-[371.4px]">
                    <Image fill src={'/images/inst03.png'} alt="inst03" />
                </div>

                <div className="relative w-[160px] h-[160px] md:w-[278.6px] md:h-[278px] lg:w-[371.4px] lg:h-[371.4px]">
                    <Image fill src={'/images/inst04.png'} alt="inst04" />
                </div>

                <div className="hidden md:flex relative w-[160px] h-[160px] md:w-[278.6px] md:h-[278px] lg:w-[371.4px] lg:h-[371.4px]">
                    <Image fill src={'/images/inst05.png'} alt="inst05" />
                </div>

                <div className="hidden md:flex relative w-[160px] h-[160px] md:w-[278.6px] md:h-[278px] lg:w-[371.4px] lg:h-[371.4px]">
                    <Image fill src={'/images/inst06.png'} alt="inst06" />
                </div>

                <div className="hidden lg:block relative w-[160px] h-[160px] md:w-[278.6px] md:h-[278px] lg:w-[371.4px] lg:h-[371.4px]">
                    <Image fill src={'/images/inst07.png'} alt="inst07" />
                </div>

                <div className="hidden lg:block relative w-[160px] h-[160px] md:w-[278.6px] md:h-[278px] lg:w-[371.4px] lg:h-[371.4px]">
                    <Image fill src={'/images/inst08.png'} alt="inst08" />
                </div>

                <div className="hidden lg:block relative w-[160px] h-[160px] md:w-[278.6px] md:h-[278px] lg:w-[371.4px] lg:h-[371.4px]">
                    <Image fill src={'/images/inst09.png'} alt="inst09" />
                </div>

                <div className="hidden lg:block relative w-[160px] h-[160px] md:w-[278.6px] md:h-[278px] lg:w-[371.4px] lg:h-[371.4px]">
                    <Image fill src={'/images/inst10.png'} alt="inst10" />
                </div>
            </div>
            <div className="flex flex-col md:flex-row lg:flex-row justify-around items-center bg-black lg:-mx-60 md:-mx-15 -mx-4">
                <div className="flex flex-col items-center md:flex-row lg:gap-[100]">
                    <div>
                        <Link href="/" className="flex items-center space-x-2 group bg-[#ffffff]">
                            <div className="relative w-[85px] h-[40px] sm:w-[130px] sm:h-[60px] md:w-[150px] md:h-[69px] lg:w-[182px] lg:h-[84px]">
                                <Image src="/logo.png" alt="Pizza Menu" fill />
                            </div>
                        </Link>
                    </div>
                    <a
                        href="tel:+79991234567"
                        className="flex items-center gap-[12] text-gray-900 hover:text-blue-600 transition-colors group"
                    >
                        <div className="flex flex-col items-center">
                            <span className="text-[#ffffff] font-black">+7 (999) 123-45-67</span>
                            <span className="text-sm text-[#ffffff]">
                                Ежедневно с 9:00 до 23:00
                            </span>
                        </div>
                    </a>
                </div>
                <span className="text-sm text-[#ffffff]">Политика конфиденциальности</span>
            </div>
        </footer>
    );
};

export default Footer;
