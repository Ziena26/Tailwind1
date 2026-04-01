import React from "react";
import { services } from "../data/data";

const Service = () => {
  return (
    <div className="w-full flex flex-col md:flex-row gap-10 py-16 px-4 max-w-6xl mx-auto">
      <div className="md:w-1/2 flex flex-col justify-center">
        <h1 className="text-3xl md:text-4xl font-bold mb-6">
          Future of support with new shape
        </h1>

        <p className="text-gray-600 mb-6">
          Discuss your goals, determine success metrics, identify problems
        </p>

        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 rounded-full bg-indigo-400 flex items-center justify-center">
              <div className="w-2 h-2 bg-indigo-600 rounded-full"></div>
            </div>
            <p>UX design content strategy</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-4 h-4 rounded-full bg-indigo-400 flex items-center justify-center">
              <div className="w-2 h-2 bg-indigo-600 rounded-full"></div>
            </div>
            <p>Development bring</p>
          </div>
        </div>

        <button className="mt-8 w-fit bg-indigo-600 text-white px-6 py-3 rounded-full hover:bg-indigo-700 transition">
          Get Started
        </button>
      </div>

      <div className="md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-8">
        {services.map((item, index) => (
          <div key={index} className="flex flex-col gap-3">
            <div>{item.icon}</div>
            <h3 className="text-lg font-semibold">{item.title}</h3>
            <p className="text-gray-600 text-sm">{item.description}</p>
            <a
              href={item.link}
              className="text-indigo-600 text-sm font-medium hover:underline"
            >
              LEARN MORE
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Service;
