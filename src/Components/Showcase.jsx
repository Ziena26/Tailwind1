import React from "react";
import ShowcaseImg from "../assets/ShowCaseImage.avif";

const Showcase = () => {
  return (
    <div className="w-full bg-orange-50 py-12 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
        <div className="w-full md:w-1/2">
          <p className="text-orange-600 font-semibold mb-3">Fresh and tasty</p>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-5">
            Enjoy delicious meals made with fresh ingredients
          </h1>
          <p className="text-gray-600 mb-6 text-lg">
            Experience warm service, beautiful dishes, and a comfortable place
            for family and friends.
          </p>

          <div className="flex gap-4">
            <button className="bg-orange-600 text-white px-6 py-3 rounded-xl">
              Order now
            </button>
            <button className="bg-white px-6 py-3 rounded-xl border border-orange-600">
              View menu
            </button>
          </div>
        </div>

        <div className="w-full md:w-1/2 flex justify-center">
          <img src={ShowcaseImg} className="rounded-2xl w-full max-w-md" />
        </div>
      </div>
    </div>
  );
};

export default Showcase;
