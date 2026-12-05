'use client'

import About from "./components/About";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Services from "./components/Services";
import Work from "./components/Work";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { useCallback, useEffect, useSyncExternalStore } from "react";

const subscribeToTheme = (callback) => {
    window.addEventListener('storage', callback);
    window.addEventListener('theme-change', callback);

    return () => {
        window.removeEventListener('storage', callback);
        window.removeEventListener('theme-change', callback);
    };
};

const getThemeSnapshot = () => {
    const savedTheme = localStorage.getItem('theme');

    return savedTheme
        ? savedTheme === 'dark'
        : window.matchMedia('(prefers-color-scheme: dark)').matches;
};

const getServerThemeSnapshot = () => false;

export default function Home() {

const isDarkMode = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
);

const setIsDarkMode = useCallback((value) => {
    const nextTheme = typeof value === 'function'
        ? value(getThemeSnapshot())
        : value;

    localStorage.setItem('theme', nextTheme ? 'dark' : 'light');
    window.dispatchEvent(new Event('theme-change'));
}, []);

useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
}, [isDarkMode]);


    return (
        <>
            <Navbar
                isDarkMode={isDarkMode}
                setIsDarkMode={setIsDarkMode}
            />

            <Header isDarkMode={isDarkMode} />
            <About isDarkMode={isDarkMode} />
            <Services isDarkMode={isDarkMode} />
            <Work isDarkMode={isDarkMode} />
            <Contact isDarkMode={isDarkMode} />
            <Footer isDarkMode={isDarkMode} />
        </>
    );
}

