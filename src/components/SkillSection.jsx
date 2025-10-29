import React from "react";
import uiuxIcon from '../assets/icons/uiux.svg';
import frontendIcon from '../assets/icons/frontend.svg';
import brandingIcon from '../assets/icons/branding.svg';
import motionIcon from '../assets/icons/motion.svg';

const skills = [
  {
    title: "UI/UX Design",
    description: "Figma, Adobe XD, Sketch",
    color: "bg-[#F0E7FF]",
    image: uiuxIcon,
    shapeStyle: "w-[220px] h-[192px] rounded-[16px]", 
  },
  {
    title: "Frontend Dev",
    description: "React, Vue, Tailwind",
    color: "bg-[#E0EAFE]",
    image: frontendIcon,
    shapeStyle: "w-[220px] h-[192px] rounded-[16px]", 
  },
  {
    title: "Branding",
    description: "Logo, Identity, Print",
    color: "bg-[#FFE978]",
    image: brandingIcon,
    shapeStyle: "w-[220px] h-[192px] rounded-[16px]", 
  },
  {
    title: "Motion Graphic",
    description: "After Effects, Lottie",
    color: "bg-[#E0EAFE]",
    image: motionIcon,
    shapeStyle: "w-[220px] h-[192px] rounded-[16px]",
  },
];

const SkillsSection = () => {
  return (
    <section className="py-16 px-6 text-center bg-white">
      <h2 className="text-3xl font-bold text-gray-800 mb-10 ">My Skills</h2>
      <div className="flex justify-center">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
          {skills.map((skill, index) => (
            <div
              key={index}
              className={`${skill.color} ${skill.shapeStyle} shadow-md p-6 flex flex-col items-center justify-center transition-transform transform hover:-translate-y-2 hover:shadow-lg`}
            >
              <img
                src={skill.image}
                alt={skill.title}
                className="w-[38px] h-[36px] mb-4 object-contain" 
              />
              <h3 className="h-[25px] font-poppins text-[18px] font-bold text-[#232946] leading-[100%]  mb-1">
                {skill.title}
              </h3>
              <p className="w-[170px] font-poppins text-gray-600 text-[14px] text-center leading-[100%]">
                {skill.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
