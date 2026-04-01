import React from "react";
import leftImage from "../assets/monitor-card.webp";

const Monitor = () => {
  return (
    <div className="flex flex-col md:flex-row items-center w-full py-12">
      <div className="w-full md:w-1/2 px-6 md:px-12 mt-8 md:mt-0">
        <h1 className="text-emerald-800 font-semi-bold">MONITOR</h1>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-4 mb-6">
          Introducing best mobile carousels
        </h2>

        <p className="text-gray-600 mb-8">
          Before the ship is really back. Round, round, all around the world.
          Round all around the world.
        </p>

        <a
          href="#"
          className="text-blue-500 font-semibold flex items-center gap-4 mt-8"
        >
          Learn more about monitoring →
        </a>
      </div>

      <div className="w-full md:w-1/2 flex justify-center px-6 md:px-12 mt-8 md:mt-0">
        <img src={leftImage} alt="monitor" className="max-w-md w-full" />
      </div>
    </div>
  );
};
export default Monitor;