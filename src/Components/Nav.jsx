import React, { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

const Nav = () => {
  const [activeLink, setActiveLink] = useState(true);

  return (
    <div className="relative bg-amber-100 shadow-sm px-6 py-3 flex justify-between items-center">
      
      <div className="flex items-center gap-3">
        <div className="md:hidden" onClick={() => setActiveLink(!activeLink)}>
          {activeLink ? (
            <HiX className="w-7 h-7 cursor-pointer" />
          ) : (
            <HiMenu className="w-7 h-7 cursor-pointer" />
          )}
        </div>

        <div className="w-10 h-10 bg-orange-500 rounded-full"></div>
      </div>

      <div className="hidden md:flex gap-3">
        <a href="#">Home</a>
        <a href="#">Products</a>
        <a href="#">Solutions</a>
        <a href="#">Pricing</a>
        <a href="#">Contact</a>
      </div>

      <div className="flex gap-4">
        <button className="bg-white px-6 py-2 rounded-xl shadow sm:block">
          Sign Up
        </button>
        <button className="bg-purple-600 px-6 py-2 rounded-xl text-white sm:block">
          Login
        </button>
      </div>

      {activeLink && (
        <div className={'absolute top-full left-0 w-64 bg-amber-100 transition-all duration-300 md:hidden ' + (activeLink ? "block" : "hidden")}>
         <div className="flex flex-col gap-6 px-6 py-6 font-medium">
          <a href="#">Home</a>
          <a href="#">Products</a>
          <a href="#">Solutions</a>
          <a href="#">Pricing</a>
          <a href="#">Contact</a>
           </div>
      </div>
      ) }
   </div>
  );
};

export default Nav;