
import React from 'react';
import { assets, workData } from '../assets/assets.js';
import Image from 'next/image';

const Work = () => {
    return (
        <div id="work" className="w-full px-[12%] py-10 scroll-mt-20">

            <h4 className="text-center mb-2 text-lg font-Ovo">
                My portfolio
            </h4>

            <h2 className="text-center text-5xl font-Ovo">
                My latest work
            </h2>

            <p className="text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo">
                Explore my recent projects, where I turn creative ideas into
                responsive, interactive, and user-friendly web applications
                using modern technologies.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 my-10 gap-5">

                {workData.map((project, index) => (
                    <div
                        key={index}
                        className="aspect-square bg-no-repeat bg-cover bg-center rounded-lg relative cursor-pointer group"
                        style={{
                            backgroundImage: `url(${project.bgImage})`
                        }}
                    >

                        <div className="bg-white dark:bg-darkTheme dark:text-white w-10/12 rounded-md absolute bottom-5 left-1/2 -translate-x-1/2 py-3 px-5 flex items-center justify-between duration-500 group-hover:bottom-7">

                            <div>
                                <h2>{project.title}</h2>
                                <p className="text-sm">{project.description}</p>
                            </div>

                            <div className="border rounded-full border-black dark:border-white w-9 aspect-square flex items-center justify-center shadow-[2px_2px_0_#000] group-hover:bg-lime-300 transition">
                                {assets.send_icon && (
                                    <Image
                                        src={assets.send_icon}
                                        alt="Send icon"
                                        width={20}
                                        height={20}
                                        className="w-5"
                                    />
                                )}
                            </div>

                        </div>
                    </div>
                ))}

            </div>

            <a
                href="https://github.com/divyanshiyadav8917"
                target="_blank"
                rel="noopener noreferrer"
                className="w-max flex items-center justify-center gap-2 text-gray-700 dark:text-white border-[0.5px] border-gray-700 dark:border-white rounded-full py-3 px-10 mx-auto my-20 hover:bg-lightHover dark:hover:bg-darkHover duration-500"
            >
                Show more

                {assets.right_arrow_bold && (
                    <Image
                        src={assets.right_arrow_bold}
                        alt="Right arrow"
                        width={16}
                        height={16}
                        className="w-4"
                    />
                )}
            </a>

        </div>
    );
};

export default Work;
