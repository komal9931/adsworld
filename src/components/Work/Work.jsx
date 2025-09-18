import React from "react";

const Work = () => {
  const stats = [
    { value: "500K", label: "Projects Done" },
    { value: "300K", label: "Happy Clients" },
    { value: "120+", label: "Team Members" },
    { value: "50+", label: "Countries Served" },
    { value: "10+", label: "Years of Experience" },
    { value: "24/7", label: "Customer Support" },
  ];

  return (
    <section className="py-16 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-48 bg-gray-50">
      <div className="max-w-6xl mx-auto text-center">
        {/* Section Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-12">
          We are Dedicated to Our Work
        </h1>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300"
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-[#f37112]">
                {stat.value}
              </h2>
              <p className="text-gray-600 mt-2 text-sm sm:text-base">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
