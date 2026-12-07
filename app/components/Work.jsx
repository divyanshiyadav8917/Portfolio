
'use client';

import React, { useState } from 'react';
import { assets, workData } from '../assets/assets.js';
import Image from 'next/image';

const Work = () => {
    const [showAll, setShowAll] = useState(false);

    const visibleProjects = showAll
        ? workData
        : workData.slice(0, 3);

    return (
        <div
            id="work"
            className="w-full px-[8%] lg:px-[12%] py-4 scroll-mt-20"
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

                {visibleProjects.map((project, index) => (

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


                            {/* Technologies + Project Links */}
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


                                {/* Project Links */}
                                <div className="flex items-center gap-2 shrink-0">

                                    {/* GitHub Repository */}
                                    {project.githubLink && (
                                        <a
                                            href={project.githubLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`View ${project.title} GitHub repository`}
                                            title="GitHub Repository"
                                            className="w-10 h-10 rounded-full
                                            flex items-center justify-center
                                            border border-gray-300
                                            dark:border-white/20
                                            text-gray-800 dark:text-white
                                            hover:bg-gray-900 hover:text-white
                                            dark:hover:bg-white dark:hover:text-gray-900
                                            hover:-translate-y-1
                                            transition-all duration-300"
                                        >
                                            <svg
                                                viewBox="0 0 24 24"
                                                className="w-5 h-5 fill-current"
                                            >
                                                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.3 9.42 7.87 10.95.58.1.79-.25.79-.56v-2.1c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.71 1.25 3.37.95.1-.75.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.19-1.49 3.15-1.18 3.15-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.4-5.26 5.69.42.36.79 1.06.79 2.14v3.18c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                                            </svg>
                                        </a>
                                    )}


                                    {/* Live Demo Arrow */}
                                    {project.liveLink && (
                                        <a
                                            href={project.liveLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`View ${project.title} live demo`}
                                            title="Live Demo"
                                            className="w-10 h-10 rounded-full
                                            flex items-center justify-center
                                            bg-purple-100 text-purple-700
                                            dark:bg-purple-900/40 dark:text-purple-300
                                            border border-purple-200
                                            dark:border-purple-500/30
                                            hover:bg-purple-600 hover:text-white
                                            dark:hover:bg-purple-600
                                            hover:-translate-y-1 hover:rotate-45
                                            transition-all duration-300"
                                        >
                                            <svg
                                                viewBox="0 0 24 24"
                                                className="w-5 h-5"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            >
                                                <path d="M7 17 17 7" />
                                                <path d="M7 7h10v10" />
                                            </svg>
                                        </a>
                                    )}

                                </div>

                            </div>

                        </div>

                    </div>

                ))}

            </div>


            {/* Show More Button */}
            {!showAll && workData.length > 3 && (
                <button
                    type="button"
                    onClick={() => setShowAll(true)}
                    className="w-max flex items-center justify-center
                    gap-3 text-gray-700 dark:text-white
                    border border-gray-500 dark:border-white
                    rounded-full py-3 px-10 mx-auto mt-16
                    hover:bg-purple-600 hover:text-white
                    hover:border-purple-600
                    transition-all duration-300"
                >
                    Show More

                    <Image
                        src={assets.right_arrow_bold}
                        alt=""
                        width={16}
                        height={16}
                        className="w-4 dark:invert"
                    />
                </button>
            )}

        </div>
    );
};

export default Work;
