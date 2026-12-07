
'use client';

import React, { useState } from 'react';
import { assets } from '../assets/assets.js';
import Image from 'next/image';

const Contact = ({ isDarkMode }) => {
    const [result, setResult] = useState('');
    const [isSending, setIsSending] = useState(false);

    const onSubmit = async (event) => {
        event.preventDefault();
        setIsSending(true);
        setResult('Sending your message...');

        const form = event.target;
        const formData = new FormData(form);

        formData.append(
            'access_key',
            'ddb39fea-98c4-4726-92da-5288183c90ea'
        );

        try {
            const response = await fetch(
                'https://api.web3forms.com/submit',
                {
                    method: 'POST',
                    body: formData
                }
            );

            const data = await response.json();

            if (data.success) {
                setResult('Message sent successfully!');
                form.reset();
            } else {
                setResult(data.message || 'Something went wrong.');
            }

        } catch (error) {
            console.error(error);
            setResult('Unable to send message. Please try again.');
        } finally {
            setIsSending(false);
        }
    };

    return (
        <div
            id="contact"
            style={{
                backgroundImage: isDarkMode
                    ? 'none'
                    : "url('/footer-bg-color.png')"
            }}
            className="w-full px-[8%] sm:px-[12%] py-14 scroll-mt-20 bg-no-repeat bg-center bg-[length:90%_auto]"
        >

            {/* Heading */}
            <div className="text-center">

                <h4 className="mb-3 text-lg font-Ovo text-gray-600 dark:text-gray-300">
                    Contact with me
                </h4>

                <h2 className="text-4xl sm:text-5xl font-Ovo text-gray-900 dark:text-white">
                    Get in touch
                </h2>

                <p className="max-w-2xl mx-auto mt-6 mb-12 font-Ovo text-gray-600 dark:text-gray-300 leading-relaxed">
                    I&apos;m always open to new opportunities, collaborations,
                    and exciting projects. Feel free to reach out if you have
                    any questions or would like to work together.
                    Let&apos;s create something amazing!
                </p>

            </div>

            {/* Contact Form Box */}
            <div className="max-w-2xl mx-auto p-6 sm:p-8
                bg-white/70 dark:bg-[#29223d]
                rounded-2xl shadow-lg
                border border-gray-200 dark:border-white/10">

                <form
                    onSubmit={onSubmit}
                    className="flex flex-col gap-5"
                >

                    {/* Name and Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                        <input
                            type="text"
                            placeholder="Enter your name"
                            required
                            name="name"
                            className="w-full p-4 rounded-xl border border-gray-300 dark:border-white/20 bg-white/80 dark:bg-[#29223d] text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
                        />

                        <input
                            type="email"
                            placeholder="Enter your email"
                            required
                            name="email"
                            className="w-full p-4 rounded-xl border border-gray-300 dark:border-white/20 bg-white/80 dark:bg-[#29223d] text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
                        />

                    </div>

                    {/* Message */}
                    <textarea
                        rows="6"
                        placeholder="Enter your message"
                        required
                        name="message"
                        className="w-full p-4 rounded-xl border border-gray-300 dark:border-white/20 bg-white/80 dark:bg-[#29223d] text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 resize-none"
                    />

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={isSending}
                        className="w-full flex items-center justify-center gap-3 mt-2 px-6 py-4 rounded-full
                        bg-gray-900 text-white
                        dark:bg-[#f9e7d8] dark:text-[#1e1930]
                        hover:bg-purple-700 hover:text-white
                        dark:hover:bg-purple-600 dark:hover:text-white
                        transition-all duration-300
                        cursor-pointer
                        disabled:opacity-60 disabled:cursor-not-allowed
                        shadow-lg hover:shadow-xl hover:-translate-y-1"
                    >
                        {isSending ? 'Sending...' : 'Send Message'}

                        {assets.right_arrow_white && (
                            <Image
                                src={assets.right_arrow_white}
                                alt=""
                                width={16}
                                height={16}
                                className={`w-4 h-auto ${isDarkMode ? 'brightness-0' : ''}`}
                            />
                        )}
                    </button>

                    {/* Form Status */}
                    <p
                        className="text-center text-sm text-gray-700 dark:text-gray-300"
                        role="status"
                        aria-live="polite"
                    >
                        {result}
                    </p>

                </form>
            </div>
        </div>
    );
};

export default Contact;
