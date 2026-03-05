import React from "react";
import {NavLink } from "react-router";

const Header = () => {
  return (
    <>
      <div className="flex justify-around p-8">
        <div>
          <img src="src/assets/Logo.svg" alt="" />
        </div>
        <div>
          <ul className="flex justify-center items-center space-x-10">
            <li>
              <NavLink to="/" className={({isActive})=> `${isActive ? 'font-bold text-amber-500' : 'font-normal'}`}>Home</NavLink>
            </li>
            <li>
              <NavLink to="about" className={({isActive})=> `${isActive ? 'font-bold text-amber-500' : 'font-normal'}`}>About</NavLink>
            </li>
            <li>
              <NavLink to="work" className={({isActive})=> `${isActive ? 'font-bold text-amber-500' : 'font-normal'}`}>Work</NavLink>
            </li>
            <li>
              <NavLink to="/testimonial" className={({isActive})=> `${isActive ? 'font-bold text-amber-500' : 'font-normal'}`}>Testimonials</NavLink>
            </li>
            <li>
              <NavLink to="/contact" className={({isActive})=> `${isActive ? 'font-bold text-amber-500' : 'font-normal'}`}>Contact</NavLink>
            </li>
            <li>
              <NavLink to="/" >
                <i className="fa-solid fa-cart-shopping"></i>
              </NavLink>
            </li>
            <li>
              <button className="border px-4 py-2 rounded-4xl cursor-pointer bg-[#FE9E0B] text-white text-sm font-semibold">
                Booking Now
              </button>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Header;
