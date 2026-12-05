
import React from 'react';
import Image from 'next/image';
import { assets } from '../assets/assets.js';

const Header = () => {
  return (
    <div
      id="top"
      className="w-14/15 max-w-5xl text-center mx-auto h-screen flex flex-col items-center justify-center"
    >
      <div>
        {assets.profile_img && (
          <Image
            src={assets.profile_img}
            alt="Profile photo"
            width={128}
            height={128}
            className="rounded-full w-35 h-35 object-cover"
          />
        )}
      </div>

      <h3 className="flex items-end justify-center gap-2 text-xl md:text-2xl mb-3 font-Ovo">
        Hi! I&apos;m Divyanshi Yadav.
        {assets.hand_icon && (
          <Image src={assets.hand_icon} alt="Hand wave" width={24} height={24} className="w-6" />
        )}
      </h3>

      <h1 className="text-3xl sm:text-6xl lg:text-[66px] font-Ovo">
        Aspiring Software Developer.
      </h1>

      <p className="max-w-2xl mx-auto font-Ovo">
        I build responsive and user-friendly web applications using modern technologies. Passionate about MERN stack development, problem-solving, and turning ideas into practical digital solutions.
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
        <a
          href="#contact"
          className="px-10 py-3 border border-white rounded-full bg-black text-white flex items-center gap-2 dark:bg-transparent"
        >
          Contact me
          {assets.right_arrow_white && (
            <Image src={assets.right_arrow_white} alt="" width={16} height={16} />
          )}
        </a>

        <a
          href="/Divyanshi_Yadav_Resume (1).pdf"
          download
          className="px-10 py-3 border rounded-full border-gray-500 flex items-center gap-2 bg-white dark:text-black"
        >
          My resume
          {assets.download_icon && (
            <Image src={assets.download_icon} alt="" width={16} height={16} />
          )}
        </a>
      </div>
    </div>
  );
};

export default Header;
