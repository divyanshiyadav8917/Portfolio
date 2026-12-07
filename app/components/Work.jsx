'use client';

import React from 'react';
import { assets, workData } from '../assets/assets.js';
import Image from 'next/image';

const Work = () => {
    return (
        <div
            id="work"
            className="w-full px-[8%] lg:px-[12%] py-16 scroll-mt-20"
        >

            {/* Section Heading */}
            <h4 className="text-center mb-2 text-lg font-Ovo">
                My portfolio
            </h4>

            <h2 className="text-center text-4xl md:text-5xl font-Ovo">
                My latest work
            </h2>

            <p className="text-center max-w-2xl mx-auto mt-5 mb-14 font-Ovo text-gray-600 dark:text-gray-300">
                Explore my recent projects, where I turn creative ideas into
                responsive, interactive, and user-friendly web applications
                using modern technologies.
            </p>


            {/* Project Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

                {workData.map((project, index) => (

                    <div
                        key={index}
                        className="group rounded-2xl overflow-hidden
                        bg-white dark:bg-darkTheme
                        border border-gray-200 dark:border-white/20
                        shadow-md hover:shadow-xl
                        hover:-translate-y-2
                        transition-all duration-300"
                    >

                        {/* Project Image */}
                        <div className="relative aspect-[4/3] overflow-hidden">

                            <div
                                className="absolute inset-0 bg-cover bg-center
                                transition-transform duration-700
                                group-hover:scale-105"
                                style={{
                                    backgroundImage: `url(${project.bgImage})`
                                }}
                            />

                        </div>


                        {/* Project Information */}
                        <div className="p-5">

                            <h3 className="text-xl font-semibold mb-2
                                text-gray-900 dark:text-white
                                group-hover:text-purple-600
                                transition-colors duration-300">
                                {project.title}
                            </h3>

                            <p className="text-sm text-gray-600
                                dark:text-gray-300 mb-4">
                                {project.description}
                            </p>


                            {/* Project Features */}
                            <div className="mb-5">

                                <h4 className="text-sm font-semibold mb-3
                                    text-gray-800 dark:text-white">
                                    Key Features
                                </h4>

                                <ul className="space-y-2">

                                    {project.features?.map((feature, i) => (
                                        <li
                                            key={i}
                                            className="flex items-start gap-2
                                            text-sm text-gray-600
                                            dark:text-gray-300"
                                        >
                                            <span className="text-purple-600
                                                dark:text-purple-400">
                                                ✓
                                            </span>

                                            {feature}
                                        </li>
                                    ))}

                                </ul>

                            </div>


                            {/* Live Link + Technologies */}
                            <div className="flex items-center justify-between
                                gap-3 pt-4 border-t
                                border-gray-200 dark:border-white/20">

                                


                                {/* Technologies */}
                                <div className="flex flex-wrap gap-2">

                                    {project.technologies?.map((tech, i) => (
                                        <span
                                            key={i}
                                            className="text-xs font-medium
                                            px-2.5 py-1 rounded-full
                                            bg-purple-100 text-purple-700
                                            dark:bg-purple-900/40
                                            dark:text-purple-300"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                                {project.liveLink && (
                                    <a
                                        href={project.liveLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`View ${project.title} live demo`}
                                        title="Live Demo"
                                        className="shrink-0 w-11 h-11 rounded-full
                                        bg-lime-300 border border-lime-400
                                        flex items-center justify-center
                                        hover:bg-lime-400 hover:scale-110
                                        transition-all duration-300
                                        animate-pulse"
                                    >
                                        <Image
                                            src={assets.send_icon}
                                            alt="Live Demo"
                                            width={20}
                                            height={20}
                                            className="w-5 h-5"
                                        />
                                    </a>
                                )}

                            
                            </div>

                        </div>

                    </div>

                ))}

            </div>


            {/* Show More Button */}
            <a
                href="https://github.com/divyanshiyadav8917"
                target="_blank"
                rel="noopener noreferrer"
                className="w-max flex items-center justify-center
                gap-3 text-gray-700 dark:text-white
                border border-gray-500 dark:border-white
                rounded-full py-3 px-10 mx-auto mt-16
                hover:bg-purple-600 hover:text-white
                hover:border-purple-600
                transition-all duration-300"
            >
                Show more

                <Image
                    src={assets.right_arrow_bold}
                    alt="Right arrow"
                    width={16}
                    height={16}
                    className="w-4 dark:invert"
                />
            </a>

        </div>
    );
};

export default Work;
