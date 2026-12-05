
import React from 'react';
import { assets } from '../assets/assets.js';
import Image from 'next/image';

const Footer = () => {
    return (
        <div className="mt-20">

            <div className="text-center">

                <div className="w-full flex justify-center items-center mb-2">
                    <h1 className="text-2xl font-bold text-center">
                        Divyanshi Yadav
                    </h1>
                </div>

                <div className="w-max flex items-center gap-2 mx-auto">
                    <Image
                        src={assets.mail_icon}
                        alt="Email"
                        width={24}
                        height={24}
                        className="w-6"
                    />
                    yadavdivyanshi616@gmail.com
                </div>

                <div className="w-max flex items-center gap-2 mx-auto">
                    <b font-size='500px'>✆</b>+91 6306888917
                </div>

            </div>

            <div className="text-center sm:flex items-center justify-between border-t border-gray-400 mx-[10%] mt-12 py-6">

                <p>© 2026 Divyanshi Yadav. All rights reserved.</p>

                <ul className="flex items-center gap-10 justify-center mt-4 sm:mt-0">
                    <li>
                        <a href="https://github.com/divyanshiyadav8917" target="_blank" rel="noopener noreferrer">
                            GitHub
                        </a>
                    </li>

                    <li>
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                            LinkedIn
                        </a>
                    </li>
                </ul>

            </div>
        </div>
    );
};

export default Footer;
