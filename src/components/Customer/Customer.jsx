import React from "react";

const feedbacks = [
  {
    text: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eligendi laborum quisquam, quasi consequuntur earum laboriosam provident culpa blanditiis deleniti temporibus!",
    name: "Alex Robinson",
    role: "Marketing Director",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    text: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eligendi laborum quisquam, quasi consequuntur earum laboriosam provident culpa blanditiis deleniti temporibus!",
    name: "Samantha Smith",
    role: "Product Manager",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
  },
];

const Customer = () => {
  return (
    <section
      id="pricing"
      className="py-12 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-48 bg-gray-100 text-center"
    >
      <h1 className="text-2xl sm:text-3xl font-bold mb-10 text-gray-800">
        Customer Feedbacks
      </h1>

      <div className="flex flex-col sm:flex-row flex-wrap justify-center sm:justify-evenly gap-6 sm:gap-8 mb-8">
        {feedbacks.map((feedback, index) => (
          <div
            key={index}
            className="bg-white p-6 sm:p-6 md:p-6 rounded-xl shadow-lg max-w-md flex flex-col justify-between text-left"
          >
            {/* Feedback Text */}
            <p className="text-gray-600 text-sm sm:text-base mb-4">
              {feedback.text}
            </p>

            {/* Footer with Name and Image */}
            <div className="flex justify-between items-center mt-auto">
              <div>
                <h2 className="text-gray-800 font-semibold text-sm sm:text-base">
                  {feedback.name}
                </h2>
                <p className="text-gray-500 text-xs sm:text-sm">
                  {feedback.role}
                </p>
              </div>
              <img
                src={feedback.img}
                alt={feedback.name}
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Button outside all cards */}
      <div className="text-center mt-8 sm:mt-12">
        <button className="px-10 sm:px-14 py-3 sm:py-4 rounded-lg font-semibold bg-[#f37112] text-white shadow-md hover:bg-[#d95d0e] transition duration-300">
          Get Started
        </button>
      </div>
    </section>
  );
};

export default Customer;
