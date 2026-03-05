import React from "react";

const WorkCard = ({paths}) => {
  return (
    <div className="flex space-x-3 justify-center items-center gap-30">
      {paths.length> 0 && paths.map((source,index)=>(
        <div key={index} className="h-70 w-50 mt-20 space-y-5 flex flex-col justify-center items-center bg-[#ff990054] rounded-2xl px-2">
        <div>
          <img className="h-20" src={source} alt="" />
        </div>
        <div>
          <span className="text-xl font-semibold">Pick Meals</span>
        </div>
        <div className="text-center">
          <span className="text-sm">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Delectus in
          ducimus.</span>
        </div>
      </div>
      ))}
    </div>
  );
};

export default WorkCard;
