
import React from 'react';
import { assets } from '../assets/assets.js';
import Image from 'next/image';

const Footer = () => {
    return (
        <footer className="mt-24">

            {/* Footer Main Section */}
            <div className="bg-[#f9e7d8] dark:bg-[#1e1930] 
            border-t border-gray-300/50 dark:border-white/10">

                <div className="text-center py-12">

                    <h1 className="text-2xl font-bold mb-4">
                        Divyanshi Yadav
                    </h1>

                    <div className="w-max flex items-center gap-2 mx-auto mb-3">
                        <Image
                            src={assets.mail_icon}
                            alt="Email"
                            width={24}
                            height={24}
                        />
                        <a href="mailto:yadavdivyanshi616@gmail.com">
                            yadavdivyanshi616@gmail.com
                        </a>
                    </div>

                    <div className="w-max flex items-center gap-2 mx-auto">
                        <span className="text-xl">☎</span>
                        <a href="tel:+916306888917">
                            +91 6306888917
                        </a>
                    </div>

                </div>

                {/* Bottom Section */}
                <div className="border-t border-gray-300/50 
                dark:border-white/10 mx-[10%]">

                    <div className="text-center sm:flex items-center 
                    justify-between py-6 gap-4">

                        <p>© 2026 Divyanshi Yadav.</p>
                        <p>All rights reserved.</p>

                        <ul className="flex items-center gap-8 
                        justify-center mt-4 sm:mt-0">

                            <li>
                                <a href="https://github.com/divyanshiyadav8917"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-purple-500 transition">
                                    GitHub
                                </a>
                            </li>

                            <li>
                                <a href="https://linkedin.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-purple-500 transition">
                                    LinkedIn
                                </a>
                            </li>

                        </ul>
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Footer;

