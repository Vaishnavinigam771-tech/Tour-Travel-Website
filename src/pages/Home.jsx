import React, { useState } from "react";

import jaipur from "../assets/jaipur.png";
import shimla from "../assets/shimla.png";
import udaipur from "../assets/udaipur.png";
import ladakh from "../assets/ladakh.png";
import agra from "../assets/agra.png";
import mumbai from "../assets/mumbai.png";
import kerala from "../assets/kerala.png";
import manali from "../assets/manali.png";
import goa from "../assets/goaa.png";

const Home = () => {
  const [priceValue, setPriceValue] = useState(400);
  const [search, setSearch] = useState("");
  const [selectedPlace, setSelectedPlace] = useState(null);

  const places = [
    { id: 1, name: "Goa", img: goa, price: "₹12,999", location: "West India" },
    { id: 2, name: "Manali", img: manali, price: "₹9,499", location: "Himachal Pradesh" },
    { id: 3, name: "Jaipur", img: jaipur, price: "₹7,999", location: "Rajasthan" },
    { id: 4, name: "Kerala", img: kerala, price: "₹11,499", location: "South India" },
    { id: 5, name: "Ladakh", img: ladakh, price: "₹15,999", location: "Jammu & Kashmir" },
    { id: 6, name: "Udaipur", img: udaipur, price: "₹8,999", location: "Rajasthan" },
    { id: 7, name: "Shimla", img: shimla, price: "₹8,499", location: "Himachal Pradesh" },
    { id: 8, name: "Mumbai", img: mumbai, price: "₹10,999", location: "Maharashtra" },
    { id: 9, name: "Agra", img: agra, price: "₹6,999", location: "Uttar Pradesh" },
  ];

  const filteredPlaces = places.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-full">

      {/* ================= HERO ================= */}
      <div className="relative w-full h-screen overflow-hidden">

        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute w-full h-full object-cover"
        >
          <source src="/videos/travell.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-center h-full px-6 gap-10 text-white">

          {/* TEXT */}
          <div className="text-center md:text-left space-y-4 max-w-xl">

            <p className="text-blue-300 tracking-widest uppercase text-sm">
              ✈️ Explore The World
            </p>

            <h1 className="text-4xl md:text-6xl font-bold">
              Discover Beautiful Destinations
            </h1>

            <p className="text-gray-200">
              Travel across India & experience unforgettable adventures.
            </p>
          </div>

          {/* SEARCH BOX */}
          <div className="bg-white/90 text-black p-6 rounded-2xl shadow-xl w-full max-w-sm space-y-4">

            <h2 className="text-xl font-bold text-center">Search Trip</h2>

            <input
              type="text"
              placeholder="Search destination..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border p-3 rounded-md"
            />

            <div>
              <div className="flex justify-between">
                <span>Max Price</span>
                <span className="text-blue-600 font-bold">₹{priceValue}</span>
              </div>

              <input
                type="range"
                min="1000"
                max="20000"
                value={priceValue}
                onChange={(e) => setPriceValue(e.target.value)}
                className="w-full accent-blue-600"
              />
            </div>

            <button className="w-full bg-blue-600 text-white py-2 rounded-md">
              Search
            </button>

          </div>
        </div>
      </div>

      {/* ================= BEST PLACES (SCROLL BG FIXED) ================= */}
      <div
        className="py-20 bg-fixed bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470')",
        }}
      >
        <div className="bg-black/70 py-16">

          <div className="container mx-auto px-4">

            <h2 className="text-4xl font-bold text-white mb-10 border-l-8 border-blue-400 pl-4">
              Best Places to Visit ✈️
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

              {filteredPlaces.map((p) => (
                <div
                  key={p.id}
                  className="bg-white rounded-xl overflow-hidden shadow-lg hover:scale-105 transition"
                >
                  <img src={p.img} className="h-52 w-full object-cover" />

                  <div className="p-5 space-y-2">
                    <h3 className="font-bold text-lg">{p.name}</h3>
                    <p className="text-gray-500">📍 {p.location}</p>
                    <p className="text-blue-600 font-bold">{p.price}</p>

                    <button
                      onClick={() => setSelectedPlace(p)}
                      className="mt-3 w-full bg-gradient-to-r from-blue-600 to-sky-500 text-white py-2 rounded-md"
                    >
                      Book Now ✈️
                    </button>
                  </div>
                </div>
              ))}

            </div>
          </div>
        </div>
      </div>

      {/* ================= BOOKING MODAL ================= */}
      {selectedPlace && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">

          <div className="bg-white p-6 rounded-xl w-[90%] md:w-[400px] space-y-3">

            <h2 className="text-2xl font-bold">{selectedPlace.name}</h2>

            <p>📍 {selectedPlace.location}</p>
            <p>💰 {selectedPlace.price}</p>

            <p className="text-sm text-gray-600">
              ✈️ Flight Available | Hotel Included | Free Cancellation
            </p>

            <button className="w-full bg-green-600 text-white py-2 rounded-md">
              Confirm Ticket
            </button>

            <button
              onClick={() => setSelectedPlace(null)}
              className="w-full mt-2 bg-red-500 text-white py-2 rounded-md"
            >
              Close
            </button>

          </div>
        </div>
      )}

    </div>
  );
};

export default Home;