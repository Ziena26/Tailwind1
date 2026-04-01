import React, { useState } from "react";

const Price = () => {
  const [number, setNumber] = useState(1);

  const Pricestarter = number * 80;
  const Pricebusiness = number * 150;

  return (
    <div className="w-full flex flex-col items-center py-16 px-4">
      <h1 className="font-bold text-3xl md:text-4xl text-center mb-10">
        Pricing
      </h1>

      <div className="w-full max-w-5xl flex flex-col md:flex-row justify-center gap-8 mb-10">
        <div className="flex-1 bg-white shadow-lg rounded-xl p-8 hover:shadow-xl transition">
          <h2 className="text-lg text-gray-500 mb-4">Starter</h2>
          <p className="text-3xl font-bold">${Pricestarter}/mo</p>
        </div>

        <div className="flex-1 bg-white shadow-lg rounded-xl p-8 hover:shadow-xl transition">
          <h2 className="text-lg text-gray-500 mb-4">Business</h2>
          <p className="text-3xl font-bold">${Pricebusiness}/mo</p>
        </div>
      </div>

      <div className="w-full  max-w-md flex flex-col items-center gap-4">
        <input
          type="range"
          min="1"
          max="50"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          className="w-full accent-sky-500 bg-white"
        />
        <div className="flex justify-between w-full text-sm text-gray-500">
          <span>1</span>
          <span>50</span>
        </div>
      </div>

      <div className="mt-10 text-center">
        <p className="text-gray-600 mb-4">Ready get started?</p>
        <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition">
          Get Started
        </button>
      </div>
    </div>
  );
};

export default Price;
