import React from "react";
import { footerLinks } from "../data/data";

const Footer = () => {
  return (
    <div className="w-full bg-orange-600 py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-4 md:flex-row md:justify-between md:items-center">
        <h2 className="text-white text-3xl font-bold">FoodHouse</h2>

        <div className="flex gap-4 md:gap-6">
          {footerLinks.map((item, index) => (
            <a
              key={index}
              href="#"
              className="text-white text-sm hover:text-gray-200"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Footer;
