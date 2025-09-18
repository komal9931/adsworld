"use client";
import React from "react";

const Pricing = () => {
  const plans = [
    {
      name: "Basic",
      features: [
        "SEO Marketing",
        "Content Thinking",
        "Marketing Strategy",
        "SEO Optimization",
        "Social Media Marketing",
        "Business Enlightenment",
      ],
      price: "$70/month",
    },
    {
      name: "Standard",
      features: [
        "Everything in Basic",
        "Email Marketing",
        "Advanced Analytics",
        "Competitor Research",
        "Paid Ads Setup",
        "Monthly Reports",
      ],
      price: "$120/month",
    },
    {
      name: "Premium",
      features: [
        "Everything in Standard",
        "Full Campaign Management",
        "Dedicated Support",
        "Conversion Optimization",
        "Custom Branding",
        "Quarterly Business Review",
      ],
      price: "$250/month",
    },
  ];

  return (
    <section
      id="contact"
      className="py-16 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-48 bg-gray-50"
    >
      <div className="max-w-7xl mx-auto text-center">
        {/* Section Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-12">
          Affordable Pricing
        </h1>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className="bg-white p-6 sm:p-8 rounded-2xl shadow-md border-2 border-gray-50 
          hover:border-[#f37112] hover:shadow-xl transition duration-300 flex flex-col items-center"
            >
              {/* Plan Name */}
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">
                {plan.name}
              </h2>

              {/* Features */}
              <ul className="text-gray-600 text-sm sm:text-base space-y-2 sm:space-y-3 mb-6">
                {plan.features.map((feature, i) => (
                  <li key={i}>✔ {feature}</li>
                ))}
              </ul>

              {/* Price & Button */}
              <div className="mt-auto text-center">
                <p className="text-2xl sm:text-3xl font-bold text-[#f37112] mb-4">
                  {plan.price}
                </p>
                <button className="px-5 sm:px-6 py-3 rounded-lg font-semibold bg-[#f37112] text-white shadow-md hover:bg-[#d95d0e] transition duration-300">
                  Start Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
