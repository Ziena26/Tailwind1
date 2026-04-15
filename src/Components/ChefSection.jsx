import React from "react";
import { chefInfo } from "../data/data";

const ChefSection = () => {
  return (
    <section className="w-full bg-orange-50 py-10 md:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {chefInfo.map((item, index) => (
          <div
            key={index}
            className="grid grid-cols-1 items-center gap-8 rounded-none md:grid-cols-2 md:gap-12"
          >
            <div className="flex justify-center">
              <img
                src={item.image}
                alt={item.title}
                className="h-auto w-full my-4 rounded-[28px] object-cover"
              />
            </div>

            <div className="max-w-xl">
              <p className="mb-3 text-sm font-semibold text-orange-600">
                Meet the chef
              </p>

              <h2 className="mb-4 text-3xl font-bold leading-tight text-slate-900 md:text-5xl">
                {item.title}
              </h2>

              <p className="mb-6 text-base leading-7 text-slate-600 md:text-lg">
                {item.description}
              </p>

              <button className="rounded-xl bg-orange-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600">
                Learn More
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ChefSection;
