import React from "react";

const About = () => {
  return (
    <div
      className="min-h-screen bg-cover bg-center relative py-16"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470')",
      }}
    >
      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/70"></div>

      <div className="relative z-10 container mx-auto px-4 text-white">

        {/* TITLE */}
        <div className="text-center mb-14">
          <h1 className="text-4xl md:text-5xl font-extrabold">
            About Our Travel Agency ✈️
          </h1>

          <p className="text-gray-200 mt-4 max-w-2xl mx-auto">
            We create unforgettable travel experiences with comfort, adventure and luxury.
          </p>
        </div>

        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 hover:scale-105 transition">
            <h2 className="text-xl font-bold text-blue-300 mb-2">🌍 Mission</h2>
            <p className="text-gray-200">
              To make travel easy, affordable and memorable for everyone.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 hover:scale-105 transition">
            <h2 className="text-xl font-bold text-blue-300 mb-2">✈️ Services</h2>
            <p className="text-gray-200">
              Flight booking, hotels, tour packages and adventure trips.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 hover:scale-105 transition">
            <h2 className="text-xl font-bold text-blue-300 mb-2">💙 Why Us</h2>
            <p className="text-gray-200">
              Trusted by thousands of travelers with 24/7 support.
            </p>
          </div>

        </div>

        {/* CTA SECTION */}
        <div className="mt-14 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 text-center">

          <h2 className="text-3xl font-bold mb-3">
            Let’s Explore The World Together 🌍
          </h2>

          <p className="text-gray-200 mb-6">
            Your journey starts with us. Discover new places and experiences.
          </p>

          <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-full font-semibold transition">
            Start Journey
          </button>

        </div>

      </div>
    </div>
  );
};

export default About;