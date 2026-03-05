import React from "react";

const About = () => {
  return (
    <div className="flex mt-10 ml-20 gap-20">
      <div className="absolute top-0 left-0 h-200 -z-1">
        <img
          className="h-full object-cover"
          src="src/assets/about-background.png"
          alt=""
        />
      </div>
      <div className="h-125 ">
        <img
          className="h-full object-cover"
          src="src/assets/about-background-image.png"
          alt=""
        />
      </div>
      <div className="w-101.5 h-164 space-y-8">
        <div>
          <span className="text-4xl text-[#4C4C4C] font-semibold">
            Food Is An Important Part Of A Balanced Diet
          </span>
        </div>
        <div>
          <span className="text-[#828282] text-md">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsa
            molestias nihil animi ab distinctio, error libero quis iure commodi
            facilis id dolorum odio corporis repellat est nulla quisquam ipsum
            iste.
          </span>
        </div>
        <div>
          <span className="text-[#828282] text-md">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsa
            molestias nihil animi ab distinctio.
          </span>
        </div>
        <div className="flex items-center space-x-10">
          <button className="px-5 py-3 rounded-4xl bg-[#FE9E0B] cursor-pointer">
            <div className="space-x-4 text-center">
              <span className="text-white">Learn More</span>
              <i className="fa-solid fa-arrow-right-long text-white"></i>
            </div>
          </button>
          <div className="flex items-center space-x-2 cursor-pointer">
            <i className="fa-regular fa-circle-play text-5xl"></i>
            <span className="text-sm">Watch Video</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
