import React from "react";
import WorkCard from "./WorkCard";
import { useState } from "react";

const Work = () => {
    const [imagePath, setImagePath] = useState(['src/assets/pick-meals-image.png','src/assets/choose-image.png','src/assets/delivery-image.png'])
    
  return (
    <div className="mt-10">
      <div className="flex flex-col justify-center items-center space-y-5">
        <div>
          <span className="text-4xl text-[#4C4C4C] font-semibold">How it Works</span>
        </div>
        <div className="max-h-50.25 max-w-89.25 text-center">
          <span className="text-[#828282] text-md">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit.
            Reprehenderit voluptate suscipit animi accusamus.
          </span>
        </div>
      </div>
      <div>
        {imagePath.length > 0 && <WorkCard paths={imagePath}/>}
      </div>
    </div>
  );
};

export default Work;
