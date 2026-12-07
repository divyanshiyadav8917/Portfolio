
'use client'

import React, { useRef, useState, useEffect } from 'react'
import { assets } from '../assets/assets.js'
import Image from 'next/image'

const Navbar = ({ isDarkMode, setIsDarkMode }) => {

    const [isScroll, setIsScroll] = useState(false);
    const [isVisible, setIsVisible] = useState(true);

    const sideMenuRef = useRef(null);
    const lastScrollY = useRef(0);

    // Open Mobile Menu
    const openMenu = () => {
        if (sideMenuRef.current) {
            sideMenuRef.current.style.transform = 'translateX(-16rem)';
        }
    };

    // Close Mobile Menu
    const closeMenu = () => {
        if (sideMenuRef.current) {
            sideMenuRef.current.style.transform = 'translateX(16rem)';
        }
    };

    // Hide Navbar on Scroll Down, Show on Scroll Up
    useEffect(() => {

        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            setIsScroll(currentScrollY > 50);

            if (currentScrollY < 50) {
                setIsVisible(true);
            }
            else if (currentScrollY < lastScrollY.current) {
                setIsVisible(true);
            }
            else if (currentScrollY > lastScrollY.current) {
                setIsVisible(false);
            }

            lastScrollY.current = currentScrollY;
        };

        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };

    }, []);

    // Navigation Links
    const navLinks = [
        { title: 'Home', link: '#top' },
        { title: 'About me', link: '#about' },
        { title: 'Services', link: '#services' },
        { title: 'My Work', link: '#work' }
    ];

    return (
        <>
            {/* Header Background */}
            {assets.header_bg_color && (
                <div className="fixed top-0 right-0 w-11/12 -z-10 translate-y-[-80%] dark:hidden">
                    <Image
                        src={assets.header_bg_color}
                        alt=""
                        className="w-full h-auto"
                        loading="eager"
                    />
                </div>
            )}

            {/* Navbar */}
            <nav
                className={`w-full fixed top-0 left-0 px-5 lg:px-8 xl:px-[8%] py-4
                flex items-center justify-between z-50
                transition-all duration-500 ease-in-out

                ${isVisible
                    ? 'translate-y-0 opacity-100'
                    : '-translate-y-full opacity-0 pointer-events-none'
                }

                ${isScroll
                    ? 'bg-white/50 backdrop-blur-lg shadow-sm dark:bg-darkTheme dark:shadow-white/20'
                    : 'bg-transparent'
                }`}
            >

                {/* Logo */}
                <a
                    href="#top"
                    className="group flex items-center gap-1 ml-2"
                >
                    <span className="text-2xl md:text-3xl font-bold tracking-tight
                        text-gray-900 dark:text-white
                        transition-all duration-300
                        group-hover:text-purple-600
                        group-hover:scale-105">
                        Divyanshi
                    </span>

                    <span className="text-2xl md:text-3xl font-bold tracking-tight
                        text-purple-600
                        transition-all duration-300
                        group-hover:text-pink-500
                        group-hover:scale-105">
                        Yadav
                    </span>

                    <span className="w-2 h-2 rounded-full bg-purple-600
                        mb-5 transition-all duration-300
                        group-hover:scale-150 group-hover:bg-pink-500">
                    </span>
                </a>

                {/* Desktop Navigation */}
                <ul
                    className={`hidden md:flex items-center gap-6 lg:gap-8
                    rounded-full px-12 py-3
                    ${isScroll
                        ? ''
                        : 'bg-white/50 shadow-sm dark:bg-transparent dark:border dark:border-white/50'
                    }`}
                >

                    {navLinks.map(({ title, link }) => (
                        <li key={title}>
                            <a
                                href={link}
                                className="font-Ovo
                                text-gray-800 dark:text-white
                                transition-colors duration-300
                                hover:text-purple-600 dark:hover:text-purple-400"
                            >
                                {title}
                            </a>
                        </li>
                    ))}

                </ul>

                {/* Right Side Actions */}
                <div className="flex items-center gap-4">

                    {/* Dark Mode Toggle */}
                    <button
                        onClick={() => setIsDarkMode(prev => !prev)}
                        aria-label="Toggle dark mode"
                        className="cursor-pointer transition-transform duration-300 hover:scale-110"
                    >
                        {(isDarkMode ? assets.sun_icon : assets.moon_icon) && (
                            <Image
                                src={isDarkMode ? assets.sun_icon : assets.moon_icon}
                                alt=""
                                width={24}
                                height={24}
                                className="w-6 h-auto"
                            />
                        )}
                    </button>

                    {/* Contact Button */}
                    <a
                        href="#contact"
                        className="hidden lg:flex items-center gap-3 px-10 py-2.5
                        border border-gray-500 rounded-full ml-4 font-Ovo
                        transition-all duration-300 cursor-pointer
                        hover:bg-purple-600 hover:text-white hover:border-purple-600
                        dark:hover:bg-purple-500 dark:hover:border-purple-500
                        hover:shadow-md"
                    >
                        Contact

                        <Image
                            src={assets.arrow_icon}
                            alt=""
                            width={12}
                            height={12}
                            className="w-3 h-auto transition-transform duration-300"
                        />
                    </a>

                    {/* Mobile Menu Button */}
                    <button
                        className="block md:hidden ml-3 cursor-pointer transition-transform duration-300 hover:scale-110"
                        onClick={openMenu}
                        aria-label="Open menu"
                    >
                        <Image
                            src={isDarkMode ? assets.menu_white : assets.menu_black}
                            alt=""
                            width={24}
                            height={24}
                            className="w-6 h-auto"
                        />
                    </button>

                </div>

                {/* Mobile Menu */}
                <ul
                    ref={sideMenuRef}
                    className="flex md:hidden flex-col gap-4 py-20 px-10
                    fixed -right-64 top-0 bottom-0 w-64 z-[60] h-screen
                    bg-rose-50 dark:bg-darkHover dark:text-white
                    transition-transform duration-500"
                >

                    {/* Close Button */}
                    <div
                        className="absolute right-6 top-6 cursor-pointer transition-transform duration-300 hover:rotate-90"
                        onClick={closeMenu}
                    >
                        <Image
                            src={isDarkMode ? assets.close_white : assets.close_black}
                            alt="Close menu"
                            width={20}
                            height={20}
                            className="w-5 h-auto"
                        />
                    </div>

                    {/* Mobile Navigation Links */}
                    {[
                        { title: 'Home', link: '#top' },
                        { title: 'About me', link: '#about' },
                        { title: 'Services', link: '#services' },
                        { title: 'My Work', link: '#work' },
                        { title: 'Contact me', link: '#contact' }
                    ].map(({ title, link }) => (
                        <li key={title}>
                            <a
                                href={link}
                                onClick={closeMenu}
                                className="relative inline-block font-Ovo
                                transition-all duration-300
                                hover:text-purple-600 dark:hover:text-purple-400
                                hover:translate-x-1
                                after:content-['']
                                after:absolute after:left-0 after:-bottom-1
                                after:w-0 after:h-[2px]
                                after:bg-purple-600 dark:after:bg-purple-400
                                after:transition-all after:duration-300
                                hover:after:w-full"
                            >
                                {title}
                            </a>
                        </li>
                    ))}

                </ul>

            </nav>
        </>
    )
}

export default Navbar;
