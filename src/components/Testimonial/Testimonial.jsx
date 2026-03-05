import React from "react";

const Testimonial = () => {
  return (
    <div className="mt-10 space-y-20 flex flex-col justify-center items-center">

      <div className="flex flex-col justify-center items-center space-y-5">
        <div>
          <span className="text-4xl text-[#4C4C4C] font-semibold">
            What They are Saying
          </span>
        </div>
        <div className="max-w-xl text-center mx-auto">
          <span className="text-[#828282] text-md">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Laborum
            accusamus consequatur accusantium, nihil.sit amet consectetur adipisicing sit amet
          </span>
        </div>
      </div>

      <div className="flex flex-col justify-center items-center space-y-3 p-5 w-200">
        <div>
          <img src="src/assets/john-doe-image.png" alt="" />
        </div>
        <div className="max-w-xl text-center mx-auto">
          <span className="text-[#828282] text-md">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Laborum
            accusamus consequatur accusantium, nihil.sit amet consectetur adipisicing sit amet
          </span>
        </div>
        <div><span className="text-sm text-[#828282]">Rating - 5/5</span></div>
        <div><span className="font-semibold">John Doe</span></div>
      </div>

    </div>
  );
};

export default Testimonial;
