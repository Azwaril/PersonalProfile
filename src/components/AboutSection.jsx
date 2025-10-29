import React from "react";
import profileImage from "../assets/images/profile.jpg";
import iconcentang from "../assets/icons/centang.svg";
import vector from "../assets/icons/vector.svg";

export default function AboutSection() {
  return (
    <section className="py-16 px-6 bg-[#F3F4F6]">
      <h2 className="text-[28px] sm:text-[30px] font-bold text-[#232946] font-poppins text-center mb-10 ml-0 lg:ml-20">
        About Me
      </h2>

      <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-32">
        <div className="relative flex justify-center">
          <div className="absolute -top-6 -left-6 w-40 sm:w-48 h-40 sm:h-48 bg-gradient-to-r from-[#E0EAFE] to-[#F9E5FF] rounded-full -z-10 blur-sm"></div>
          <img
            src={profileImage}
            alt="Profile"
            className="w-56 sm:w-64 h-56 sm:h-64 rounded-[16px] object-cover bg-gray-100 shadow-md border-[4px] border-[#E0EAFE] mt-4 lg:-mt-16"
          />
        </div>

        <div className="max-w-md text-center lg:text-left">
          <p className="text-[16px] sm:text-[18px] text-[#5A5F73] font-poppins leading-relaxed">
            Hi! I’m Rama, a passionate designer and frontend developer based in Jakarta.
            With a background in visual design and a love for coding, I specialize in building websites and
            apps that are not only stunning but also user-friendly.
          </p>

          <div className="flex flex-wrap justify-center lg:justify-start mt-8 gap-3">
            {["UI/UX Design", "Web Development", "Branding", "Motion Graphics"].map((tag) => (
              <span
                key={tag}
                className="flex items-center gap-1 bg-[#F0E7FF] border border-[#E5E7EB] text-[#7755FF] text-[14px] rounded-[8px] px-3 py-1 font-poppins font-semibold">
                <img src={iconcentang} alt="centang" className="w-4 h-4" />
                {tag}
              </span>
            ))}
          </div>

          <button className="flex items-center justify-center lg:justify-start gap-2 w-full sm:w-[300px] md:w-[360px] lg:w-[464px] h-[48px] bg-gradient-to-r from-[#7755FF] to-[#FF54B0] text-white font-poppins font-semibold py-2.5 px-6 rounded-[12px] mt-10 mx-auto lg:mx-0">
            <img src={vector} alt="vector" className="w-4 h-4" />
            Let’s Connect
          </button>
        </div>
      </div>
    </section>
  );
}
