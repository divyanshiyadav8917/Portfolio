
import React from 'react';
import { assets, infoList, toolsData } from '../assets/assets.js';
import Image from 'next/image';
import { motion } from 'motion/react';

const About = ({ isDarkMode }) => {
    return (
        <motion.div
            id="about"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full px-[8%] sm:px-[12%] py-20 scroll-mt-20"
        >

            {/* Heading */}
            <h4 className="text-center mb-2 text-lg font-Ovo text-gray-600 dark:text-gray-300">
                Introduction
            </h4>

            <h2 className="text-center text-4xl sm:text-5xl font-Ovo text-gray-900 dark:text-white">
                About me
            </h2>

            {/* Image left + Description right */}
            <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16 my-16">

                {/* Image */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="w-full sm:w-[350px] lg:w-[380px] shrink-0"
                >
                    {assets.user_image && (
                        <Image
                            src={assets.user_image}
                            alt="Profile"
                            width={450}
                            height={650}
                            className="w-full rounded-3xl"
                        />
                    )}
                </motion.div>

                {/* Description */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="flex-1"
                >
                    <p className="font-Ovo text-gray-700 dark:text-gray-300 leading-8 text-base sm:text-lg">
                        I&apos;m a Computer Science graduate and aspiring Software Developer passionate about building responsive web applications and solving real-world problems. I have hands-on experience with the MERN stack, JavaScript, Node.js, Express.js, MongoDB, and SQL. I&apos;m a quick learner who enjoys exploring new technologies and continuously improving my skills.
                    </p>
                </motion.div>

            </div>

            {/* All cards in one row */}
            <motion.ul
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            >
                {infoList.map(({ icon, iconDark, title, description }, index) => (
                    <motion.li
                        key={index}
                        whileHover={{ y: -6 }}
                        transition={{ duration: 0.3 }}
                        className="border border-gray-400 rounded-xl p-6 cursor-pointer
                        bg-white/60 dark:bg-white/5
                        hover:bg-lightHover dark:hover:bg-darkHover
                        hover:shadow-lg transition-colors duration-300"
                    >
                        <Image
                            src={isDarkMode && iconDark ? iconDark : icon}
                            alt={title}
                            width={28}
                            height={28}
                            className="w-7 h-7"
                        />

                        <h3 className="my-3 font-semibold text-gray-800 dark:text-white">
                            {title}
                        </h3>

                        <p className="text-gray-600 text-sm dark:text-gray-300">
                            {description}
                        </p>
                    </motion.li>
                ))}
            </motion.ul>

            {/* Tools centered below cards */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="mt-16 flex flex-col items-center"
            >
                <h3 className="text-2xl font-Ovo text-gray-800 dark:text-white mb-7">
                    Tools I Used
                </h3>

                <ul className="flex items-center justify-center gap-5 sm:gap-8">
                    {toolsData.map((tool, index) => (
                        <motion.li
                            key={index}
                            whileHover={{ y: -6, scale: 1.08 }}
                            className="flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 border border-gray-400 rounded-xl cursor-pointer hover:shadow-lg transition-shadow duration-300"
                        >
                            <Image
                                src={tool}
                                alt={`Tool ${index + 1}`}
                                width={32}
                                height={32}
                                className="w-7 sm:w-8"
                            />
                        </motion.li>
                    ))}
                </ul>
            </motion.div>

        </motion.div>
    );
};

export default About;
