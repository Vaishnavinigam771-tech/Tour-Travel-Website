import React from "react";

import jaipur from "../assets/jaipur.png";
import manali from "../assets/manali.png";
import goa from "../assets/goaa.png";
import kerala from "../assets/kerala.png";
import ladakh from "../assets/ladakh.png";
import udaipur from "../assets/udaipur.png";
import shimla from "../assets/shimla.png";
import mumbai from "../assets/mumbai.png";
import agra from "../assets/agra.png";

const places = [
  { id: 1, name: "Goa", img: goa, price: "₹12,999", location: "West India", desc: "Beaches & nightlife vibes" },
  { id: 2, name: "Manali", img: manali, price: "₹9,499", location: "Himachal Pradesh", desc: "Snow mountains & adventure" },
  { id: 3, name: "Jaipur", img: jaipur, price: "₹7,999", location: "Rajasthan", desc: "Royal palaces & culture" },
  { id: 4, name: "Kerala", img: kerala, price: "₹11,500", location: "South India", desc: "Backwaters & nature beauty" },
  { id: 5, name: "Ladakh", img: ladakh, price: "₹15,999", location: "Jammu & Kashmir", desc: "High mountains & bike trips" },
  { id: 6, name: "Udaipur", img: udaipur, price: "₹8,500", location: "Rajasthan", desc: "Lakes & royal heritage" },
  { id: 7, name: "Shimla", img: shimla, price: "₹8,999", location: "Himachal Pradesh", desc: "Cold hills & scenic views" },
  { id: 8, name: "Mumbai", img: mumbai, price: "₹10,999", location: "Maharashtra", desc: "City of dreams" },
  { id: 9, name: "Agra", img: agra, price: "₹6,999", location: "Uttar Pradesh", desc: "Taj Mahal & history" },
];

const Place = () => {
  return (
    <div
      className="min-h-screen py-14 bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470')",
      }}
    >

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* CONTENT */}
      <div className="relative z-10 container mx-auto px-4">

        {/* TITLE */}
        <h1 className="text-4xl font-extrabold text-white border-l-8 border-blue-400 pl-4 mb-12">
          Explore Best Places ✈️
        </h1>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">

          {places.map((place) => (
            <div
              key={place.id}
              className="bg-white/95 backdrop-blur-md rounded-2xl overflow-hidden shadow-lg hover:-translate-y-3 hover:shadow-2xl transition duration-300"
            >

              {/* IMAGE */}
              <div className="overflow-hidden">
                <img
                  src={place.img}
                  alt={place.name}
                  className="w-full h-56 object-cover hover:scale-110 transition duration-500"
                />
              </div>

              {/* CONTENT */}
              <div className="p-5 space-y-2">

                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-bold">{place.name}</h2>
                  <span className="text-blue-600 font-bold">
                    {place.price}
                  </span>
                </div>

                <p className="text-gray-500 text-sm">
                  📍 {place.location}
                </p>

                <p className="text-gray-600 text-sm">
                  {place.desc}
                </p>

                <button className="mt-4 w-full bg-gradient-to-r from-blue-600 to-sky-500 text-white py-2 rounded-lg hover:scale-105 transition">
                  Book Now
                </button>

              </div>
            </div>
          ))}

        </div>

      </div>
    </div>
  );
};

export default Place;