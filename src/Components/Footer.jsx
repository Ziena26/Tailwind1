import React from "react";
import { footerLinks } from "../data/data";

const Footer = () => {
  return (
    <div className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-12 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {Object.keys(footerLinks).map((section, index) => (
          <div key={index}>
            <h3 className="font-semibold mb-4">{section}</h3>
            <ul className="flex flex-col gap-2 text-sm text-gray-200">
              {footerLinks[section].map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="hover:text-white transition">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Footer;
