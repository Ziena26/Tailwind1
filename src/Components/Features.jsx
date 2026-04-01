import React from "react";
import { features } from "../data/data";   

const Features = () => {
  return (
    <div className="py-20 bg-white text-center">
      <h2 className="text-3xl font-bold mb-12">
        How can we help your business?
      </h2>

      <div className="flex justify-center gap-16">
        {features.map((item, index) => (
          <div key={index} className="max-w-xs">
            
            <div
              className="w-24 h-24 rounded-full flex items-center justify-center mb-4 text-white text-3xl mx-auto"
              style={{
                backgroundColor:
                  index === 0
                    ? "#ff0000"
                    : index === 1
                    ? "#00ff00"
                    : "#0000ff",
              }}
            >
              {item.icon}
            </div>

            <h3 className="text-xl font-semibold mb-2">
              {item.title}
            </h3>

            <p className="text-gray-600">
              {item.description}
            </p>

          </div>
        ))}
      </div>
    </div>
  );
};

export default Features;