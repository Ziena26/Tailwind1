import React from "react";
import rightimage from "../assets/stats.webp";

const Schedule = () => {
  return (
    <div className="flex flex-col md:flex-row items-center w-full py-12">
      
      <div className="w-full md:w-1/2 flex justify-center px-6 md:px-12">
        <img src={rightimage} alt="stats" className="max-w-md w-full" />
      </div>

      <div className="w-full md:w-1/2 px-6 md:px-12 mt-8 md:mt-0">
        <h1 className="text-orange-500 font-semibold">SCHEDULE</h1>
        

        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-4 mb-6">
          Streamline Your Business With Smart Scheduling Solutions
        </h2>

        <p className="text-gray-600">
          Take control of your time, boost productivity with our intelligent
          scheduling system. Automate appointments, manage team availability and
          deliver exceptional customer experience through seamless calendar
          management.
        </p>

        <a
          href="#"
          className="text-blue-500 font-semibold flex items-center gap-4 mt-8"
        >
          Explose scheduling features →
        </a>
      </div>
    </div>
  );
};
export default Schedule;