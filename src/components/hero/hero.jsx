import React, { useState } from "react";

const Hero = () => {
  const [priceValue, setPriceValue] = useState(400);

  return (
    <div className="bg-black/20 h-full py-20">

      <div className="h-full flex justify-center items-center p-4">

        <div className="container grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

          {/* TEXT SECTION */}
          <div className="text-white space-y-4">

            <p className="text-sm opacity-80">
              Our Packages
            </p>

            <h1 className="font-bold text-4xl md:text-5xl leading-tight">
              Search Your <br />
              Dream Destination ✈️
            </h1>

            <p className="text-gray-200">
              Find the best travel deals, explore new places and enjoy your journey.
            </p>

          </div>

          {/* FORM SECTION */}
          <div className="bg-white rounded-xl p-6 shadow-xl space-y-6">

            {/* PRICE SLIDER */}
            <div>
              <div className="flex justify-between items-center mb-2">

                <p className="text-gray-600">Max Price</p>

                <p className="font-bold text-xl text-blue-600">
                  ${priceValue}
                </p>

              </div>

              <input
                type="range"
                min="150"
                max="1000"
                step="10"
                value={priceValue}
                onChange={(e) => setPriceValue(e.target.value)}
                className="w-full accent-blue-600"
              />
            </div>

            {/* SEARCH INPUT */}
            <input
              type="text"
              placeholder="Search destination..."
              className="w-full border p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            {/* BUTTON */}
            <button className="w-full bg-gradient-to-r from-blue-600 to-sky-500 text-white py-3 rounded-md hover:scale-105 transition">
              Search Now
            </button>

          </div>

        </div>
      </div>
    </div>
  );
};

export default Hero;