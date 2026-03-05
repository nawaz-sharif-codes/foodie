import React from "react";

const Home = () => {
  return (
    <div className="flex mt-10 justify-center gap-20">
         <div className="absolute -z-1 top-0 right-0 ">
        <img
          className="h-200"
          src="src/assets/home-banner-background.png"
          alt=""
        />
      </div>
      <div className="h-132.75 w-93 space-y-8">
        <div>
          <span className="text-4xl text-[#4C4C4C] font-semibold">
            Your Favourite Food Delivered Hot & Fresh
          </span>
        </div>
        <div>
          <span className="text-[#828282] text-md">
            Healthy switcher chefs do all the prep work, like peeding, chopping
            & marinating, so you can cook a fresh food
          </span>
        </div>
        <div>
          <button className="px-5 py-3 rounded-4xl bg-[#FE9E0B] cursor-pointer">
            <div className="space-x-4 text-center">
              <span className="text-white">Order Now</span>
              <i className="fa-solid fa-arrow-right-long text-white"></i>
            </div>
          </button>
        </div>
      </div>
      <div className="h-125 -mt-10">
        <img className=" h-full object-cover" src="src/assets/home-banner-image.png" alt="" />
      </div>
    </div>
  );
};

export default Home;
