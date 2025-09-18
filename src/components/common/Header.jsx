// "use client";
// import React, { useState } from "react";
// import { Menu, X } from "lucide-react"; // hamburger + close icons

// const Header = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <header className="shadow-md bg-white fixed w-full z-50">
//       <nav className="flex justify-between items-center h-20 px-4 sm:px-6 md:px-12 lg:px-20 xl:px-48">
//         {/* Logo */}
//         <div className="text-2xl md:text-3xl font-bold text-[#f37112]">
//           adsWorld
//         </div>

//         {/* Desktop Menu */}
//         <ul className="hidden md:flex gap-6 lg:gap-8 items-center">
//           {["Home", "About", "Service", "Pricing", "Contact"].map((item) => (
//             <li key={item}>
//               <a
//                 href="#"
//                 className="text-[16px] sm:text-[18px] hover:text-[#f37112] transition"
//               >
//                 {item}
//               </a>
//             </li>
//           ))}
//           <li>
//             <a
//               href="#"
//               className="px-4 sm:px-5 py-2 rounded font-semibold bg-[#f37112] text-white hover:bg-[#d95d0e] transition text-sm sm:text-base"
//             >
//               Get Started
//             </a>
//           </li>
//         </ul>

//         {/* Mobile Menu Button */}
//         <button
//           className="md:hidden text-gray-700"
//           onClick={() => setIsOpen(!isOpen)}
//         >
//           {isOpen ? <X size={28} /> : <Menu size={28} />}
//         </button>
//       </nav>

//       {/* Mobile Dropdown */}
//       {isOpen && (
//         <div className="md:hidden bg-white border-t shadow-lg">
//           <ul className="flex flex-col items-center gap-4 sm:gap-6 py-4 sm:py-6">
//             {["Home", "About", "Service", "Pricing", "Contact"].map((item) => (
//               <li key={item}>
//                 <a
//                   href="#"
//                   className="text-base sm:text-lg hover:text-[#f37112] transition"
//                   onClick={() => setIsOpen(false)}
//                 >
//                   {item}
//                 </a>
//               </li>
//             ))}
//             <li>
//               <a
//                 href="#"
//                 className="px-4 sm:px-6 py-2 rounded font-semibold bg-[#f37112] text-white hover:bg-[#d95d0e] transition text-sm sm:text-base"
//                 onClick={() => setIsOpen(false)}
//               >
//                 Get Started
//               </a>
//             </li>
//           </ul>
//         </div>
//       )}
//     </header>
//   );
// };

// export default Header;
// "use client";
// import React, { useState } from "react";
// import Link from "next/link";
// import { Menu, X } from "lucide-react"; // hamburger + close icons

// const Header = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   // Menu items with paths
//   const menuItems = [
//     { name: "Home", path: "/" },
//     { name: "About", path: "/about" },
//     { name: "Service", path: "/service" },
//     { name: "Pricing", path: "/pricing" },
//     { name: "Contact", path: "/contact" },
//   ];

//   return (
//     <header className="shadow-md bg-white fixed w-full z-50">
//       <nav className="flex justify-between items-center h-20 px-4 sm:px-6 md:px-12 lg:px-20 xl:px-48">
//         {/* Logo */}
//         <div className="text-2xl md:text-3xl font-bold text-[#f37112]">
//           <Link href="/">adsWorld</Link>
//         </div>

//         {/* Desktop Menu */}
//         <ul className="hidden md:flex gap-6 lg:gap-8 items-center">
//           {menuItems.map((item) => (
//             <li key={item.name}>
//               <Link
//                 href={item.path}
//                 className="text-[16px] sm:text-[18px] hover:text-[#f37112] transition"
//               >
//                 {item.name}
//               </Link>
//             </li>
//           ))}
//           <li>
//             <Link
//               href="/get-started"
//               className="px-4 sm:px-5 py-2 rounded font-semibold bg-[#f37112] text-white hover:bg-[#d95d0e] transition text-sm sm:text-base"
//             >
//               Get Started
//             </Link>
//           </li>
//         </ul>

//         {/* Mobile Menu Button */}
//         <button
//           className="md:hidden text-gray-700"
//           onClick={() => setIsOpen(!isOpen)}
//         >
//           {isOpen ? <X size={28} /> : <Menu size={28} />}
//         </button>
//       </nav>

//       {/* Mobile Dropdown */}
//       {isOpen && (
//         <div className="md:hidden bg-white border-t shadow-lg">
//           <ul className="flex flex-col items-center gap-4 sm:gap-6 py-4 sm:py-6">
//             {menuItems.map((item) => (
//               <li key={item.name}>
//                 <Link
//                   href={item.path}
//                   className="text-base sm:text-lg hover:text-[#f37112] transition"
//                   onClick={() => setIsOpen(false)}
//                 >
//                   {item.name}
//                 </Link>
//               </li>
//             ))}
//             <li>
//               <Link
//                 href="/get-started"
//                 className="px-4 sm:px-6 py-2 rounded font-semibold bg-[#f37112] text-white hover:bg-[#d95d0e] transition text-sm sm:text-base"
//                 onClick={() => setIsOpen(false)}
//               >
//                 Get Started
//               </Link>
//             </li>
//           </ul>
//         </div>
//       )}
//     </header>
//   );
// };

// export default Header;
// "use client";
// import React, { useState } from "react";
// import { Menu, X } from "lucide-react";

// const Header = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   // Menu items with section IDs
//   const menuItems = [
//     { name: "Home", id: "home" },
//     { name: "About", id: "about" },
//     { name: "Service", id: "service" },
//     { name: "Pricing", id: "pricing" },
//     { name: "Contact", id: "contact" },
//   ];

//   const handleScroll = (id) => {
//     const section = document.getElementById(id);
//     if (section) {
//       section.scrollIntoView({ behavior: "smooth" });
//     }
//     setIsOpen(false);
//   };

//   return (
//     <header className="shadow-md bg-white fixed w-full z-50">
//       <nav className="progress-container flex justify-between items-center h-20 px-4 sm:px-6 md:px-12 lg:px-20 xl:px-48">
//         <div class="progress-bar" id="myBar"></div>
//         {/* Logo */}
//         <div
//           className="text-2xl md:text-3xl font-bold text-[#f37112] cursor-pointer"
//           onClick={() => handleScroll("home")}
//         >
//           adsWorld
//         </div>

//         {/* Desktop Menu */}
//         <ul className="hidden md:flex gap-6 lg:gap-8 items-center">
//           {menuItems.map((item) => (
//             <li key={item.name}>
//               <button
//                 onClick={() => handleScroll(item.id)}
//                 className="text-[16px] sm:text-[18px] hover:text-[#f37112] transition"
//               >
//                 {item.name}
//               </button>
//             </li>
//           ))}
//           <li>
//             <button
//               onClick={() => handleScroll("contact")}
//               className="px-4 sm:px-5 py-2 rounded font-semibold bg-[#f37112] text-white hover:bg-[#d95d0e] transition text-sm sm:text-base"
//             >
//               Get Started
//             </button>
//           </li>
//         </ul>

//         {/* Mobile Menu Button */}
//         <button
//           className="md:hidden text-gray-700"
//           onClick={() => setIsOpen(!isOpen)}
//         >
//           {isOpen ? <X size={28} /> : <Menu size={28} />}
//         </button>
//       </nav>

//       {/* Mobile Dropdown */}
//       {isOpen && (
//         <div className="md:hidden bg-white border-t shadow-lg">
//           <ul className="flex flex-col items-center gap-4 sm:gap-6 py-4 sm:py-6">
//             {menuItems.map((item) => (
//               <li key={item.name}>
//                 <button
//                   onClick={() => handleScroll(item.id)}
//                   className=" text-base sm:text-lg hover:text-[#f37112] transition"
//                 >
//                   {item.name}
//                 </button>
//               </li>
//             ))}
//             <li>
//               <button
//                 onClick={() => handleScroll("contact")}
//                 className="px-4 sm:px-6 py-2 rounded font-semibold bg-[#f37112] text-white hover:bg-[#d95d0e] transition text-sm sm:text-base"
//               >
//                 Get Started
//               </button>
//             </li>
//           </ul>
//         </div>
//       )}
//     </header>
//   );
// };

// export default Header;
"use client";
import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrollWidth, setScrollWidth] = useState(0);

  const menuItems = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Service", id: "service" },
    { name: "Pricing", id: "pricing" },
    { name: "Contact", id: "contact" },
  ];

  const handleScroll = (id) => {
    const section = document.getElementById(id);
    if (section) section.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  const handleScrollProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    setScrollWidth(scrollPercent);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScrollProgress);
    return () => window.removeEventListener("scroll", handleScrollProgress);
  }, []);

  return (
    <header className="shadow-md bg-white fixed w-full z-50">
      <nav className="flex justify-between items-center h-20 px-4 sm:px-6 md:px-12 lg:px-20 xl:px-48 relative">
        {/* Logo */}
        <div
          className="text-2xl md:text-3xl font-bold text-[#f37112] cursor-pointer"
          onClick={() => handleScroll("home")}
        >
          adsWorld
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 lg:gap-8 items-center">
          {menuItems.map((item) => (
            <li key={item.name}>
              <button
                onClick={() => handleScroll(item.id)}
                className="text-[16px] sm:text-[18px] hover:text-[#f37112] transition"
              >
                {item.name}
              </button>
            </li>
          ))}
          <li>
            <button
              onClick={() => handleScroll("contact")}
              className="px-4 sm:px-5 py-2 rounded font-semibold bg-[#f37112] text-white hover:bg-[#d95d0e] transition text-sm sm:text-base"
            >
              Get Started
            </button>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Scroll Progress Bar at bottom of header */}
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gray-300">
          <div
            className="h-1 bg-[#f37112]"
            style={{ width: `${scrollWidth}%`, transition: "width 0.2s" }}
          ></div>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-t shadow-lg">
          <ul className="flex flex-col items-center gap-4 sm:gap-6 py-4 sm:py-6">
            {menuItems.map((item) => (
              <li key={item.name}>
                <button
                  onClick={() => handleScroll(item.id)}
                  className=" text-base sm:text-lg hover:text-[#f37112] transition"
                >
                  {item.name}
                </button>
              </li>
            ))}
            <li>
              <button
                onClick={() => handleScroll("contact")}
                className="px-4 sm:px-6 py-2 rounded font-semibold bg-[#f37112] text-white hover:bg-[#d95d0e] transition text-sm sm:text-base"
              >
                Get Started
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Header;
