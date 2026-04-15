import React from "react";
import { dishes } from "../data/data";

const MenuSection = () => {
  return (
    <div className="py-12 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-slate-900">Popular Menu</h2>
          <p className="mt-2 text-gray-500">Discover our most loved dishes</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {dishes.map((item, index) => (
            <div
              key={index}
              className="bg-orange-50 rounded-2xl overflow-hidden shadow-sm"
            >
              <div>
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-65 object-cover"
                />
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-[22px] font-bold text-slate-900">
                    {item.name}
                  </h3>
                  <span className="text-orange-500 font-bold text-lg">
                    {item.price}
                  </span>
                </div>

                <p className="text-gray-500 text-base leading-7">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MenuSection;
