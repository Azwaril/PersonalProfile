// src/components/PortfolioSection.jsx
import React from "react";
import dashboardImg from "../assets/images/dashboard.png";
import mobileAppImg from "../assets/images/mobileapp.png";
import motionGraphicImg from "../assets/images/motion.png";
import dribbbleIcon from "../assets/icons/dribbble.svg";

const PortfolioSection = () => {
  const portfolios = [
    {
      id: 1,
      title: "Dashboard Web App",
      subtitle: "UI/UX, Frontend",
      image: dashboardImg,
      tag: "UI Design",
      tagColor: "bg-[#FFFFFF] text-[#4F46E5]",
    },
    {
      id: 2,
      title: "Mobile App Landing",
      subtitle: "Design, Branding",
      image: mobileAppImg,
      tag: "Mobile App",
      tagColor: "bg-[#FFFFFF] text-[#DB2777]",
    },
    {
      id: 3,
      title: "Motion Graphic",
      subtitle: "Animation, Branding",
      image: motionGraphicImg,
      tag: "Motion",
      tagColor: "bg-[#FFFFFF] text-[#16A34A]",
    },
  ];

  return (
    <section
      className="font-poppins py-20 bg-[#FAFBFC] scroll-mt-20"
      id="portfolio"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-12">
          Portfolio
        </h2>

        {/* Grid Responsif */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
          {portfolios.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden w-full max-w-[341px]"
            >
              <div className="relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-[224px] object-cover"
                />
                <span
                  className={`absolute top-3 right-3 text-[12px] font-semibold px-2 py-1 rounded-full shadow ${item.tagColor}`}
                >
                  {item.tag}
                </span>
              </div>

              <div className="p-5 text-left">
                <h3 className="font-bold text-[#232946] text-[16px] leading-[20px] mt-2">
                  {item.title}
                </h3>
                <p className="text-[#5A5F73] text-[14px] leading-[18px] mt-1">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-12">
          <button className="flex items-center gap-2 bg-gradient-to-r from-[#7755FF] to-[#FF54B0] font-semibold text-white text-[16px] py-2.5 px-6 rounded-full leading-[100%] ">
            <img src={dribbbleIcon} alt="dribbble" className="w-5 h-5" />
            More on Dribbble
          </button>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
