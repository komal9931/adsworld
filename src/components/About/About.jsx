import React from "react";

const About = () => {
  return (
    <section id="about" className="px-6 md:px-42 py-12 bg-gray-50">
      <div className="container mx-auto flex flex-col md:flex-row items-center gap-10">
        {/* Text Content */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            About Us
          </h1>
          <p className="text-gray-600 leading-relaxed mb-4">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque aut
            rerum consequatur delectus officia placeat cumque a. Laborum in
            aperiam cum modi non nisi voluptatem delectus, nobis tempora
            nesciunt quia!
          </p>
          <p className="text-gray-600 leading-relaxed mb-6">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto ipsum
            officia fugiat nisi porro cupiditate ad quidem nam commodi quia.
            Quia aspernatur eveniet eos quo rem alias voluptas est non.
          </p>
          <button className="px-6 py-3 rounded font-bold bg-[#f37012] text-white hover:bg-[#f37112] transition duration-300">
            Learn More
          </button>
        </div>

        {/* Image */}
        <div className="flex-1 w-full max-w-md md:max-w-full mx-auto">
          <img
            src="https://media.istockphoto.com/id/1427847593/photo/multiracial-portuguese-jamaican-mid-adult-businessman-with-beard-standing-smiling-at-desk.jpg?s=1024x1024&w=is&k=20&c=uAYLtdl1jcBRj-eQIQue-1nZjPbFI6HvluUw0AmC0SE="
            alt="Businessman"
            className="rounded-2xl shadow-lg w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default About;
