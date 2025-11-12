import React from "react";
import video1 from "../src/assets/videos/home.mp4";
import { FaShieldAlt, FaLeaf, FaPaw, FaWind, FaBoxOpen } from "react-icons/fa";


function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover"
        >
          <source src={video1} type="video/mp4" />
        </video>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50" />

        {/* Text Content */}
        <div className="relative z-10 text-center text-white px-6 sm:px-10 md:px-16">
          <h2 className="font-display sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-wide drop-shadow-lg">
            Welcome to <span className="text-yellow-400">Suprache</span>
          </h2>

          <p className="text-base sm:text-lg md:text-xl lg:text-2xl mt-4 text-gray-200 max-w-2xl mx-auto leading-relaxed">
            Discover luxury perfumes crafted to define your essence.
          </p>

          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold mt-6 tracking-wider">
            Suprache
            <span className="block text-xs sm:text-sm md:text-base font-light text-gray-300 mt-1">
              Luxury Fragrances
            </span>
          </h1>

          {/* Button */}
          <div className="mt-20">
            <a
              href="/shope"
              className="
                inline-block px-8 py-3 text-sm sm:text-base
                bg-yellow-400 text-black font-semibold rounded-full
                shadow-md hover:bg-yellow-500 transition-all duration-300
              "
            >
              Explore Collection
            </a>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-white">
          <div className="h-12 w-[1px] bg-gray-300 animate-pulse"></div>
          <p className="mt-2 text-sm tracking-widest uppercase animate-pulse">Scroll</p>
          <br />
        </div>
      </section>

      {/* ✅ Separate Section for the Horizontal Line */}
      <div
        className="
          relative left-1/2 right-1/2 -mx-[50vw]
          w-screen h-auto 
          bg-gradient-to-r from-transparent via-gray-400 to-transparent 
          flex justify-center gap-20 py-4 text-gray-700 
        "
      >
        <div className="flex items-center gap-2">
          <FaShieldAlt className="text-yellow-500 text-lg" />
          <p>Dermatologist Tested</p>
        </div>
        <div className="flex items-center gap-2">
          <FaLeaf className="text-green-600 text-lg" />
          <p>Vegan</p>
        </div>

        <div className="flex items-center gap-2">
          <FaPaw className="text-pink-500 text-lg" />
          <p>Cruelty-Free</p>
        </div>

        <div className="flex items-center gap-2">
          <FaWind className="text-sky-500 text-lg" />
          <p>Fragrance-Conscious</p>
        </div>

        <div className="flex items-center gap-2">
          <FaBoxOpen className="text-amber-600 text-lg" />
          <p>Sustainable Packaging</p>
        </div>
      </div>
      <section className="relative w-full h-screen flex flex-col justify-start items-center pt-20 px-6">
        <div className="text-center font-display">
          <h1 className="text-5xl font-bold">The Ritual</h1>
          <p className="mt-4 text-lg text-gray-300">Five steps to luminous, protected skin. Every product works in harmony.</p>
        </div>
        <div>
          
        </div>
      </section>

      <section className="bg-black relative w-full h-screen flex items-center justify-center overflow-hidden"></section>
    </>
  );
}

export default Home;
