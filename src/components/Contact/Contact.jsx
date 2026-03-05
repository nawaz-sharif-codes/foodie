import React from "react";

const Contact = () => {
  return (
    <div className="flex flex-col justify-center items-center space-y-10 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
      <div className="max-w-md mx-auto">
        <span className="text-4xl text-[#4C4C4C] font-semibold">
          Have Question In Mind?Let Us Help You
        </span>
      </div>
      <div className="relative  h-20 w-130 rounded-4xl p-5 flex justify-between items-center">
        <input
          className="border-none p-2 w-55 rounded-xl px-4 py-1"
          type="email"
          placeholder="youremail@gmail.com"
        />
        <button
          type="submit"
          className="absolute right-5 border-none px-9 py-3 rounded-2xl bg-[#FE9E0B] text-white text-sm font-semibold"
        >
          Submit
        </button>
      </div>
    </div>
  );
};

export default Contact;
