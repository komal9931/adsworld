import React from "react";

const Banner = () => {
  return (
    <section
      id="home"
      className="relative bg-cover bg-center h-[600px] flex flex-col justify-center items-center text-white px-4"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1542315192-1f61a1792f33?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black opacity-40"></div>

      {/* Content */}
      <div className="relative z-10 text-center space-y-6 mt-8">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
          We Help Your Business <br className="hidden sm:block" /> Grow Faster
        </h1>
        <p className="text-base sm:text-lg md:text-xl lg:text-2xl max-w-2xl mx-auto">
          Make your business grow with us to be known worldwide and get 100%
          return on your investment and engrave your business.
        </p>
        <button className="px-6 sm:px-8 md:px-10 lg:px-12 py-2 sm:py-3 rounded-lg font-semibold bg-[#f37112] text-white shadow-md hover:bg-[#d95d0e] transition duration-300">
          Get Started
        </button> 
      </div>
    </section>
  );
};

export default Banner;
