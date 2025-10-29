import React from "react";
import profile from "../assets/images/profile.jpg";
import InstagramIcon from "../assets/icons/instagram.svg";
import GithubIcon from "../assets/icons/github.svg";
import DribbleIcon from "../assets/icons/dribble.svg";
import LinkedinIcon from "../assets/icons/linkedin.svg";

export default function ProfileCard() {
  return (
    <section className="w-full bg-gradient-to-r from-[#E0EAFE] to-[#F9E5FF] min-h-screen flex items-center justify-start pt-24">
      <div className="w-full max-w-6xl mx-auto flex flex-col lg:flex-row items-center lg:items-start justify-start px-4 sm:px-8 md:px-12 lg:px-16">
        <div className="flex-1 text-center lg:text-left space-y-6 lg:pr-10">
          <p className="text-[#7755FF] font-poppins font-bold text-[14px] leading-[14px] tracking-[1.4px]">
            Hello, I'm
          </p>
          <h1 className="text-[32px] sm:text-[40px] md:text-[44px] lg:text-[48px] font-poppins font-extrabold text-gray-900 leading-tight mt-6">
            Creative Designer & <br /> Frontend Developer
          </h1>
          <p className="max-w-[446px] mx-auto lg:mx-0 font-poppins text-[16px] sm:text-[17px] md:text-[18px] text-gray-600 leading-relaxed">
            Passionate in creating beautiful and functional digital experiences.
            I love blending creativity with technology to make impactful
            solutions for users and brands.
          </p>

          <div className="flex justify-center lg:justify-start space-x-4">
            <button className="w-[151.58px] h-[50px] bg-gradient-to-r from-[#7755FF] to-[#FF54B0] text-white px-5 py-2 rounded-[12px] font-poppins font-semibold text-[16px] shadow-[0_10px_15px_rgba(0,0,0,0.1),0_4px_6px_rgba(0,0,0,0.06)]">
              See My Work
            </button>
            <button className="w-[144.05px] h-[50px] border text-[#7755FF] px-5 py-2 rounded-[12px] font-poppins font-semibold">
              Contact Me
            </button>
          </div>

          <div className="flex justify-center lg:justify-start space-x-5 mt-10">
            <img src={InstagramIcon} alt="Instagram" className="w-6 h-6 cursor-pointer hover:brightness-90" />
            <img src={GithubIcon} alt="GitHub" className="w-6 h-6 cursor-pointer hover:brightness-90" />
            <img src={DribbleIcon} alt="Dribble" className="w-6 h-6 cursor-pointer hover:brightness-90" />
            <img src={LinkedinIcon} alt="LinkedIn" className="w-6 h-6 cursor-pointer hover:brightness-90" />
          </div>
        </div>

        <div className="flex justify-center lg:justify-end mt-10 lg:mt-16 lg:ml-20">
          <div className="relative">
            <div
              className="absolute w-[160px] sm:w-[180px] md:w-[192px] h-[160px] sm:h-[180px] md:h-[192px] rounded-full border border-[#E5E7EB] z-0 opacity-25"
              style={{
                top: "-24px",
                left: "-24px",
                background:
                  "linear-gradient(135deg, #FF54B0 0%, #7755FF 50%, #FFE978 100%)",
              }}
            ></div>
            <img
              src={profile}
              alt="Profile"
              className="relative w-48 sm:w-52 md:w-56 h-48 sm:h-52 md:h-56 rounded-full object-cover border-4 border-white z-10 shadow-[0px_25px_50px_rgba(0,0,0,0.2)]"
            />
            <div
              className="absolute bg-white border border-[#E5E7EB] rounded-xl flex items-center justify-center shadow-md"
              style={{
                width: "130.8px",
                height: "40px",
                top: "164px",
                left: "87.2px",
                boxShadow:
                  "0px 10px 15px rgba(0, 0, 0, 0.1), 0px 4px 6px rgba(0, 0, 0, 0.1)",
              }}
            >
              <span className="text-[#7755FF] text-[16px] font-poppins font-semibold">
                5+ Years Exp
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
