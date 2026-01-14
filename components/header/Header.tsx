'use client';
import Image from 'next/image';
import { useState, useEffect, Dispatch, SetStateAction } from 'react';
import Link from 'next/link';

interface HeaderProps {
    setOpen: Dispatch<SetStateAction<boolean>>;
}

const Header = ({ setOpen }: HeaderProps) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isEnglish, setIsEnglish] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleLanguage = () => {
        setIsEnglish(!isEnglish);
    };

    return (
        <>
            <header className="px-4 sm:px-6 md:px-6 lg:px-0 fixed top-0 left-0 w-full bg-white z-50 transition-all duration-300">
                <div
                    className={`
          absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-[#A5A9B04D] to-[#A5A9B04D]
          transition-transform duration-300 transform origin-left
          ${isScrolled ? 'scale-x-100' : 'scale-x-0'}
        `}
                />

                <div className="container mx-auto ">
                    <div className="flex items-center justify-between lg:justify-center lg:gap-[88] py-3 sm:py-8 lg:py-12 ">
                        <Link href="/" className="flex items-center space-x-2 group">
                            <div className="relative w-[85px] h-[40px] sm:w-[130px] sm:h-[60px] md:w-[150px] md:h-[69px] lg:w-[182px] lg:h-[84px]">
                                <Image src="/logo.png" alt="Pizza Menu" fill />
                            </div>
                        </Link>
                        <nav className="hidden lg:flex items-center gap-[60]">
                            <Link
                                href="#menu"
                                className="text-[#000000] font-black hover:text-[#E52D2D] transition-colors flex items-center space-x-2 group"
                            >
                                <span className="relative">Меню</span>
                            </Link>

                            <Link
                                href="#about"
                                className="text-[#000000] font-black hover:text-[#E52D2D] transition-colors relative"
                            >
                                О нас
                            </Link>

                            <Link
                                href="#contacts"
                                className="text-[#000000] font-black hover:text-[#E52D2D] transition-colors flex items-center space-x-2"
                            >
                                <span className="relative">Контакты</span>
                            </Link>
                        </nav>
                        <div className="flex gap-[20] sm:gap-[32]">
                            <div className="flex gap-[16] sm:gap-[16] lg:gap-[60]">
                                <a
                                    href="tel:+79991234567"
                                    className="flex items-center gap-[12] text-gray-900 hover:text-blue-600 transition-colors group"
                                >
                                    <div className="relative">
                                        <Image
                                            width={40}
                                            height={40}
                                            src="/phone.png"
                                            alt="Телефон"
                                        />
                                    </div>
                                    <div className="hidden lg:flex flex-col">
                                        <span className="text-[#000000] font-black group-hover:text-[#E52D2D] transition-colors">
                                            +7 (999) 123-45-67
                                        </span>
                                        <span className="text-sm text-[#848A9A]">
                                            Звонок бесплатный
                                        </span>
                                    </div>
                                </a>

                                <a
                                    onClick={() => setOpen(true)}
                                    className="flex items-center gap-[12] text-gray-900 hover:text-blue-600 transition-colors group"
                                >
                                    <div className="relative">
                                        <Image
                                            width={40}
                                            height={40}
                                            src="/icons/pizza.svg"
                                            alt="Заказ пиццы"
                                        />
                                    </div>
                                    <div className="hidden lg:flex flex-col">
                                        <span className="text-[#000000] font-black group-hover:text-[#E52D2D] transition-colors">
                                            Ваш заказ
                                        </span>
                                        <span className="text-sm text-[#848A9A]">Итальянская</span>
                                    </div>
                                </a>
                            </div>
                            <div className="flex gap-[32]">
                                <button
                                    onClick={toggleLanguage}
                                    className="hidden md:flex items-center justify-center bg-[#EFF0F1] w-12 h-12 rounded-full hover:bg-[#E52D2D] transition-all group relative"
                                    aria-label={
                                        isEnglish
                                            ? 'Switch to Russian'
                                            : 'Переключить на английский'
                                    }
                                >
                                    <span className="ftext-[#000000] font-black  ">
                                        {isEnglish ? 'EN' : 'RU'}
                                    </span>
                                </button>

                                <button className="lg:hidden">
                                    <div className="relative">
                                        <Image
                                            width={40}
                                            height={40}
                                            src="/icons/menu.svg"
                                            alt="Меню"
                                        />
                                    </div>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <div className="h-20" />
        </>
    );
};

export default Header;
