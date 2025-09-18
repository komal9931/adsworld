import React from "react";
import {
  MegaphoneIcon,
  ChartBarSquareIcon,
  EnvelopeIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";

const Core = () => {
  const activities = [
    {
      icon: <MegaphoneIcon className="h-12 w-12 text-[#f37112]" />,
      title: "Social Media Marketing",
      desc: "Leverage social platforms to engage audiences, build brand awareness, and drive customer loyalty with proven strategies.",
    },
    {
      icon: <ChartBarSquareIcon className="h-12 w-12 text-[#f37112]" />,
      title: "Marketing Strategy",
      desc: "Craft data-driven marketing campaigns that deliver measurable growth and align with your long-term business goals.",
    },
    {
      icon: <EnvelopeIcon className="h-12 w-12 text-[#f37112]" />,
      title: "Email Marketing",
      desc: "Engage your customers directly with personalized campaigns, boosting conversions and maximizing ROI.",
    },
    {
      icon: <MagnifyingGlassIcon className="h-12 w-12 text-[#f37112]" />,
      title: "SEO Marketing",
      desc: "Optimize your online presence to rank higher, attract organic traffic, and increase visibility across search engines.",
    },
  ];

  return (
    <section
      id="service"
      className="py-16 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-48 bg-gray-50"
    >
      <div className="max-w-6xl mx-auto text-center">
        {/* Section Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-12">
          Core Activities
        </h1>

        {/* Grid - 2 top + 2 bottom */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
          {activities.map((activity, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300 flex flex-col items-center text-center"
            >
              {activity.icon}
              <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mt-4 mb-2">
                {activity.title}
              </h2>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                {activity.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Button */}
        <div className="mt-8 sm:mt-12">
          <button className="px-8 sm:px-10 py-3 rounded-lg font-semibold bg-[#f37112] text-white shadow-md hover:bg-[#d95d0e] transition duration-300">
            Get Started
          </button>
        </div>
      </div>
    </section>
  );
};

export default Core;
