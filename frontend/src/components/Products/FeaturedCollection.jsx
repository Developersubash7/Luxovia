import React from "react";
import featuredImage from "../../assets/yoga.jpg"

const FeaturedCollection = () => {
  return (
    <div className="max-w-[380px] sm:max-w-[650px] md:max-w-[700px] lg:max-w-6xl mx-auto flex flex-col lg:flex-row items-center bg-green-100/40 rounded-4xl md:mt-15">
      {/* Left Side */}
      <div className="hidden lg:w-2/5 p-8 lg:flex flex-col justify-center gap-6">
        <h3 className="text-lg font-semibold text-gray-500">Comfort and Style</h3>
        <h1 className="text-5xl font-bold text-gray-900">
          Apparel made for your everyday life
        </h1>
        <p className="text-gray-700">
          Discover high-quality, comfortable clothing that effortlessly blends
          fashion and function. Designed to make you look and feel great every day.
        </p>
        <button className="bg-black text-white px-8 py-3 rounded-md w-max hover:bg-gray-800 transition">
          Shop Now
        </button>
      </div>

      {/* Right Side */}
      <div className="w-full lg:w-3/5 h-[350px] sm:h-[400px] lg:h-auto ">
        <img
          src={featuredImage}
          alt="Featured Collection"
          className="w-full h-full object-cover sm:rounded-tr-2xl sm:rounded-tl-2xl  lg:rounded-br-4xl lg:rounded-tr-4xl"
        />
      </div>

      <div className=" p-5 flex flex-col items-center lg:hidden justify-center gap-1">
        <h3 className="text-lg font-semibold text-gray-500">Comfort and Style</h3>
        <h1 className="text-lg font-bold text-gray-900 text-center">
          Apparel made for your everyday life
        </h1>
        <p className="text-gray-700 text-center text-sm">
          Discover high-quality, comfortable clothing that effortlessly blends
          fashion and function. Designed to make you look and feel great every day.
        </p>
        <button className="bg-black  text-white px-6 py-2 rounded-md w-max hover:bg-gray-800 transition mt-5">
          Shop Now
        </button>
      </div>
    </div>
  );
};

export default FeaturedCollection;
