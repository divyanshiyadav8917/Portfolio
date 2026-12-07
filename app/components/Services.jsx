
'use client';

import React, { useState } from 'react';
import { assets, serviceData } from '../assets/assets.js';
import Image from 'next/image';

const Services = () => {

    const [selectedService, setSelectedService] = useState(null);

    // Service details
    const serviceDetails = {
        'Frontend Development': {
            technologies: [
                'HTML',
                'CSS',
                'JavaScript',
                'React.js',
                'Next.js',
                'Tailwind CSS'
            ],
            points: [
                'Building responsive and user-friendly interfaces.',
                'Creating reusable React components.',
                'Developing interactive web applications.',
                'Implementing responsive layouts for different devices.'
            ],
            projects: 'Zerodha Clone, IntellionBot, Portfolio, WeatherApp, Newsdesk'
        },

        'Backend Development': {
            technologies: [
                'Node.js',
                'Express.js',
                'REST APIs',
                'JavaScript'
            ],
            points: [
                'Developing server-side applications.',
                'Building and integrating REST APIs.',
                'Implementing application logic.',
                'Handling client-server communication.'
            ],
            projects: 'Zerodha Clone, IntellionBot, Wanderlust'
        },

        'Database Management': {
            technologies: [
                'MongoDB',
                'MySQL',
                'PostgreSQL',
                'SQL'
            ],
            points: [
                'Storing and managing application data.',
                'Performing CRUD operations.',
                'Writing SQL queries.',
                'Connecting databases with backend applications.'
            ],
            projects: 'Zerodha Clone, IntellionBot, Wanderlust, Tata Motors Internship Project'
        },

        'Full Stack Development': {
            technologies: [
                'React.js',
                'Node.js',
                'Express.js',
                'MongoDB',
                'EJS',
                'JavaScript'
            ],
            points: [
                'Developing complete web applications.',
                'Integrating frontend with backend APIs.',
                'Managing application data using databases.',
                'Building end-to-end application functionality.'
            ],
            projects: 'Zerodha Clone, IntellionBot, Wanderlust'
        }
    };

    return (
        <div id="services" className="w-full px-[8%] lg:px-[12%] py-8 scroll-mt-20">

            {/* Section Heading */}
            <h4 className="text-center mb-2 text-lg font-Ovo">
                What I offer
            </h4>

            <h2 className="text-center text-4xl md:text-5xl font-Ovo">
                My Services
            </h2>

            <p className="text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo text-gray-600 dark:text-gray-300">
                I provide creative and reliable web development solutions,
                focusing on building responsive, user-friendly, and functional
                applications. I enjoy turning ideas into practical digital
                experiences using modern technologies.
            </p>


            {/* Services Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 my-10">

                {serviceData.map(({ icon, title, description }, index) => (

                    <div
                        key={index}
                        className="border border-gray-400 dark:border-white/30
                        rounded-lg px-7 py-10
                        hover:shadow-xl cursor-pointer
                        hover:bg-lightHover dark:hover:bg-darkHover
                        hover:-translate-y-2
                        transition-all duration-500"
                    >

                        <Image
                            src={icon}
                            alt={title}
                            width={40}
                            height={40}
                            className="w-10"
                        />

                        <h3 className="text-lg my-4 text-gray-700 dark:text-white">
                            {title}
                        </h3>

                        <p className="text-sm text-gray-600 leading-5 dark:text-gray-300">
                            {description}
                        </p>

                        
                        {/* Read More Button */}
                        <button
                            type="button"
                            onClick={() => setSelectedService(title)}
                            className="relative text-sm mt-5 cursor-pointer
                            text-gray-700 dark:text-white
                            hover:text-blue-600 dark:hover:text-blue-400
                            transition-colors duration-300
                            after:content-['']
                            after:absolute after:left-0 after:-bottom-0.5
                            after:w-full after:h-[2px]
                            after:bg-blue-500
                            after:opacity-0
                            hover:after:opacity-100
                            hover:after:animate-pulse"
                        >
                            Read More
                        </button>
                    </div>
                ))}
            </div>

            {/* Service Details Modal */}
            {selectedService && (
                <div
                    className="fixed inset-0 z-[100]
                    bg-black/60 backdrop-blur-sm
                    flex items-center justify-center
                    p-4"
                    onClick={() => setSelectedService(null)}
                >
                    <div
                        className="relative w-full max-w-xl
                        max-h-[85vh] overflow-y-auto
                        bg-white dark:bg-darkTheme
                        rounded-2xl p-6 sm:p-8
                        shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >

                        {/* Close Button */}
                        <button
                            type="button"
                            onClick={() => setSelectedService(null)}
                            aria-label="Close popup"
                            className="absolute top-4 right-5
                            text-3xl text-gray-500
                            hover:text-purple-600
                            transition-colors"
                        >
                            &times;
                        </button>

                        {/* Modal Heading */}
                        <p className="text-sm text-purple-600 dark:text-purple-400 mb-2">
                            What I can do
                        </p>
                        <h2 className="text-2xl sm:text-3xl font-semibold
                            text-gray-800 dark:text-white mb-5 pr-7">
                            {selectedService}
                        </h2>

                        {/* Description */}
                        <p className="text-sm text-gray-600 dark:text-gray-300 leading-6 mb-6">
                            {serviceData.find(
                                service => service.title === selectedService
                            )?.description}
                        </p>

                        {/* Technologies */}
                        <h3 className="font-semibold text-gray-800 dark:text-white mb-3">
                            Technologies I Use
                        </h3>

                        <div className="flex flex-wrap gap-2 mb-6">

                            {serviceDetails[selectedService]?.technologies.map(
                                (tech, index) => (
                                    <span
                                        key={index}
                                        className="text-sm px-3 py-1.5
                                        rounded-full
                                        bg-purple-100 text-purple-700
                                        dark:bg-purple-900/40
                                        dark:text-purple-300"
                                    >
                                        {tech}
                                    </span>
                                )
                            )}

                        </div>

                        {/* Work Details */}
                        <h3 className="font-semibold text-gray-800 dark:text-white mb-3">
                            What I Have Worked On
                        </h3>

                        <ul className="space-y-3 mb-6">

                            {serviceDetails[selectedService]?.points.map(
                                (point, index) => (
                                    <li
                                        key={index}
                                        className="flex items-start gap-3
                                        text-sm text-gray-600 dark:text-gray-300"
                                    >
                                        <span className="text-purple-600 dark:text-purple-400">
                                            ✓
                                        </span>

                                        {point}
                                    </li>
                                )
                            )}

                        </ul>


                        {/* Related Projects */}
                        <div className="border-t border-gray-200 dark:border-white/20 pt-5">

                            <h3 className="font-semibold text-gray-800 dark:text-white mb-2">
                                Related Projects
                            </h3>

                            <p className="text-sm text-gray-600 dark:text-gray-300 mb-5">
                                {serviceDetails[selectedService]?.projects}
                            </p>

                            <a
                                href="#work"
                                onClick={() => setSelectedService(null)}
                                className="inline-flex items-center gap-2
                                bg-purple-600 text-white
                                px-6 py-3 rounded-full
                                text-sm font-medium
                                hover:bg-purple-700
                                transition-all duration-300"
                            >
                                View My Projects

                                <span>↗</span>
                            </a>

                        </div>

                    </div>

                </div>
            )}

        </div>
    );
};

export default Services;

