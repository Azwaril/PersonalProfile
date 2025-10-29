import React, { useState } from "react";
import vector from "../assets/icons/vector.svg";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow-md fixed top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <a
          href="#home"
          className="text-[20px] font-poppins font-bold text-[#232946]"
        >
          MyProfile
        </a>

        <ul className="hidden md:flex space-x-8 text-[#000000] font-poppins font-semibold text-[16px]">
          <li><a href="#about" className="hover:text-[#7755FF]">About</a></li>
          <li><a href="#skill" className="hover:text-[#7755FF]">Skills</a></li>
          <li><a href="#portfolio" className="hover:text-[#7755FF]">Portfolio</a></li>
          <li><a href="#contact" className="hover:text-[#7755FF]">Contact</a></li>
        </ul>

        <a
          href="#contact"
          className="hidden md:flex items-center gap-2 bg-gradient-to-r from-[#7755FF] to-[#FF54B0]
            text-[16px] text-white px-4 py-2 rounded-[8px]
            font-poppins font-semibold hover:opacity-90 transition translate-x-6"
        >
          <img src={vector} alt="vector" className="w-4 h-4" />
          Hire Me
        </a>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex flex-col justify-center items-center space-y-1 focus:outline-none"
        >
          <span className="block w-6 h-[2px] bg-gray-800"></span>
          <span className="block w-6 h-[2px] bg-gray-800"></span>
          <span className="block w-6 h-[2px] bg-gray-800"></span>
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-sm">
          <ul className="flex flex-col space-y-4 py-4 px-6 text-[#000000] font-poppins font-semibold text-[16px]">
            <li><a href="#about" onClick={() => setIsOpen(false)}>About</a></li>
            <li><a href="#skill" onClick={() => setIsOpen(false)}>Skills</a></li>
            <li><a href="#portfolio" onClick={() => setIsOpen(false)}>Portfolio</a></li>
            <li><a href="#contact" onClick={() => setIsOpen(false)}>Contact</a></li>
            <li>
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#7755FF] to-[#FF54B0]
                  text-white px-4 py-2 rounded-[8px] font-poppins font-semibold"
              >
                <img src={vector} alt="vector" className="w-4 h-4" />
                Hire Me
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
