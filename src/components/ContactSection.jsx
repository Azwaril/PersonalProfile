import React from "react";
import emailIcon from "../assets/icons/email.svg";
import phoneIcon from "../assets/icons/phone.svg";
import instagramIcon from "../assets/icons/instagram.svg";
import dribbleIcon from "../assets/icons/dribble.svg";
import linkedinIcon from "../assets/icons/linkedin.svg";
import githubIcon from "../assets/icons/github.svg";

const ContactSection = () => {
  return (
    <section
      className="font-poppins bg-[#EDE2FF] py-20"
      id="contact"
    >
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        
        <div>
          <h2 className="text-[28px] sm:text-[30px] font-bold text-[#232946] mb-8 sm:mb-12 leading-[32px]">
            Contact Me
          </h2>

          <p className="text-[16px] sm:text-[18px] text-[#5A5F73] mb-10 sm:mb-16 leading-[24px]">
            Interested working together? Let's talk<br className="hidden sm:block" />
            about your project and make something<br className="hidden sm:block" />
            amazing!
          </p>

          <div className="space-y-3">
            <p className="flex items-center gap-3 text-[#7755FF] text-[16px] font-semibold">
              <img src={emailIcon} alt="Email" className="w-4 h-4" />
              hello@email.com
            </p>
            <p className="flex items-center gap-3 text-[#7755FF] text-[16px] font-semibold">
              <img src={phoneIcon} alt="Phone" className="w-4 h-4" />
              +62 812-3456-7890
            </p>
          </div>

          <div className="flex items-center gap-5 mt-6">
            <a href="#" className="hover:opacity-75 transition">
              <img src={instagramIcon} alt="Instagram" className="w-6 h-6" />
            </a>
            <a href="#" className="hover:opacity-75 transition">
              <img src={githubIcon} alt="Github" className="w-6 h-6" />
            </a>
            <a href="#" className="hover:opacity-75 transition">
              <img src={dribbleIcon} alt="Dribble" className="w-6 h-6" />
            </a>
            <a href="#" className="hover:opacity-75 transition">
              <img src={linkedinIcon} alt="LinkedIn" className="w-6 h-6" />
            </a>
          </div>
        </div>

        <div className="bg-white p-6 sm:p-8 rounded-[16px] shadow-[0_20px_25px_rgba(0,0,0,0.1),0_8px_10px_rgba(0,0,0,0.1)] w-full max-w-md mx-auto md:mx-0">
          <form className="space-y-5">
            <div>
              <label className="block text-[#232946] text-[16px] font-semibold mb-1">
                Name
              </label>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-2 border border-[#E0EAFE] rounded-lg focus:ring-2 focus:ring-[#7755FF] outline-none"
              />
            </div>

            <div>
              <label className="block text-[#232946] text-[16px] font-semibold mb-1">
                Email
              </label>
              <input
                type="email"
                placeholder="you@email.com"
                className="w-full px-4 py-2 border border-[#E0EAFE] rounded-lg focus:ring-2 focus:ring-[#7755FF] outline-none"
              />
            </div>

            <div>
              <label className="block text-[#232946] text-[16px] font-semibold mb-1">
                Message
              </label>
              <textarea
                placeholder="Type your message..."
                rows="4"
                className="w-full px-4 py-2 border border-[#E0EAFE] rounded-lg focus:ring-2 focus:ring-[#7755FF] outline-none resize-none"
              ></textarea>
            </div>

            <div className="flex justify-center">
              <button
                type="submit"
                className="flex items-center justify-center bg-gradient-to-r from-[#7755FF] to-[#FF4ECD] text-white text-[16px] font-semibold py-2.5 px-6 rounded-[12px] w-full sm:w-[349px] h-[46px] hover:opacity-90 transition"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
