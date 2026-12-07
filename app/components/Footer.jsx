
import React from 'react';

const Footer = () => {
    return (
        <footer className="mt-12">

            <div className="bg-[#f9e7d8] dark:bg-[#1e1930]">

                <div className="px-[8%] lg:px-[12%] py-1">

                    {/* Top Section */}
                    <div className="flex flex-col md:flex-row
                    items-center justify-between gap-5">

                        {/* Left - Name */}
                        <a href="#top"
                            className="text-2xl md:text-3xl font-bold
                            tracking-tight text-gray-900 dark:text-white
                            hover:text-purple-600 transition-all duration-300">
                            Divyanshi Yadav
                            <span className="text-purple-600">.</span>
                        </a>

                        {/* Right - Social & Contact Icons */}
                        <div className="flex items-center gap-5 md:gap-6">

                            {/* GitHub */}
                            <a
                                href="https://github.com/divyanshiyadav8917"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub"
                                title="GitHub"
                                className="hover:-translate-y-1 transition-all duration-300"
                            >
                                <svg viewBox="0 0 24 24"
                                    className="w-6 h-6 fill-current text-gray-800 dark:text-white hover:text-purple-600">
                                    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.3 9.42 7.87 10.95.58.1.79-.25.79-.56v-2.1c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.71 1.25 3.37.95.1-.75.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.19-1.49 3.15-1.18 3.15-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.4-5.26 5.69.42.36.79 1.06.79 2.14v3.18c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                                </svg>
                            </a>

                            {/* LinkedIn */}
                            <a
                                href="https://www.linkedin.com/in/divyanshi-yadav-93015a29a/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                                title="LinkedIn"
                                className="hover:-translate-y-1 transition-all duration-300"
                            >
                                <svg viewBox="0 0 24 24"
                                    className="w-6 h-6 fill-current text-gray-800 dark:text-white hover:text-purple-600">
                                    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.35V8.99h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.26 2.37 4.26 5.46v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V8.99h3.56v11.46ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.44c.98 0 1.79-.77 1.79-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
                                </svg>
                            </a>

                            {/* Email */}
                            <a
                                href="mailto:yadavdivyanshi616@gmail.com"
                                aria-label="Email"
                                title="Email"
                                className="hover:-translate-y-1 transition-all duration-300"
                            >
                                <svg viewBox="0 0 24 24"
                                    className="w-6 h-6 fill-current text-gray-800 dark:text-white hover:text-purple-600">
                                    <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm-.4 4.25-7.1 4.74a1 1 0 0 1-1.1 0L4.2 8.25a1 1 0 0 1 1.1-1.66l6.7 4.47 6.7-4.47a1 1 0 1 1 1.1 1.66Z" />
                                </svg>
                            </a>

                            {/* Phone */}
                            <a
                                href="tel:+916306888917"
                                aria-label="Phone"
                                title="Call"
                                className="hover:-translate-y-1 transition-all duration-300"
                            >
                                <svg viewBox="0 0 24 24"
                                    className="w-6 h-6 fill-current text-gray-800 dark:text-white hover:text-purple-600">
                                    <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.56 3.57.56a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.19 2.45.56 3.57a1 1 0 0 1-.25 1.02l-2.19 2.2Z" />
                                </svg>
                            </a>

                        </div>
                    </div>

                    {/* Middle Navigation */}
                    <ul className="flex flex-wrap items-center
                    justify-center gap-6 md:gap-10 text-sm md:text-base mt-6">

                        <li>
                            <a href="#top"
                                className="hover:text-purple-600 transition-colors">
                                Home
                            </a>
                        </li>

                        <li>
                            <a href="#about"
                                className="hover:text-purple-600 transition-colors">
                                About Me
                            </a>
                        </li>

                        <li>
                            <a href="#services"
                                className="hover:text-purple-600 transition-colors">
                                Services
                            </a>
                        </li>

                        <li>
                            <a href="#work"
                                className="hover:text-purple-600 transition-colors">
                                My Work
                            </a>
                        </li>

                    </ul>

                    {/* Bottom Copyright */}
                    <div className="text-center mt-5">

                        <p className="text-sm text-gray-700 dark:text-gray-300">
                            © 2026 <span className="font-semibold">Divyanshi Yadav.</span> All rights reserved.
                        </p>

                    </div>

                </div>
            </div>
        </footer>
    );
};

export default Footer;

