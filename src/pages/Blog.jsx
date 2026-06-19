import React from "react";
import { Link } from "react-router-dom";

const blogs = [
  {
    id: 1,
    title: "Top 10 Beaches in Goa",
    desc: "Explore the most beautiful beaches with nightlife and water sports.",
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    date: "June 2026",
    content:
      "Goa is India’s top beach destination with parties, sunsets, water sports and amazing food.",
  },
  {
    id: 2,
    title: "Manali Travel Guide",
    desc: "Best places to visit, hotels and adventure activities in Manali.",
    img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    date: "May 2026",
    content:
      "Manali is famous for snow mountains, trekking, rafting and scenic valleys.",
  },
  {
    id: 3,
    title: "Jaipur Royal Heritage",
    desc: "Discover forts, palaces and rich culture of Pink City.",
    img: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da",
    date: "April 2026",
    content:
      "Jaipur is Pink City of India with royal forts, palaces and heritage culture.",
  },
  {
    id: 4,
    title: "Ladakh Bike Trip",
    desc: "Ultimate adventure guide for road trips to Ladakh.",
    img:"https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    date: "March 2026",
    content:
      "Ladakh is a dream destination for bikers with high mountains and extreme roads.",
  },
  {
    id: 5,
    title: "Kerala Backwaters",
    desc: "Peaceful houseboat experience and green landscapes.",
    img: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad",
    date: "Feb 2026",
    content:
      "Kerala is known for backwaters, houseboats and lush green nature.",
  },
  {
    id: 6,
    title: "Udaipur Lakes",
    desc: "Romantic city of lakes and royal architecture.",
    img: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc",
    date: "Jan 2026",
    content:
      "Udaipur is City of Lakes with palaces, romance and royal architecture.",
  },
];

const Blog = () => {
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

        <h1 className="text-4xl font-extrabold text-white border-l-8 border-blue-400 pl-4 mb-12">
          Travel Blogs ✈️
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {blogs.map((blog) => (
            <Link
              key={blog.id}
              to={`/blogs/${blog.id}`}
              className="bg-white/95 backdrop-blur-md rounded-2xl overflow-hidden shadow-lg hover:-translate-y-2 transition block"
            >

              <img
                src={blog.img}
                alt={blog.title}
                className="w-full h-52 object-cover"
              />

              <div className="p-5 space-y-2">

                <p className="text-sm text-blue-600 font-semibold">
                  {blog.date}
                </p>

                <h2 className="text-lg font-bold">{blog.title}</h2>

                <p className="text-gray-600 text-sm">{blog.desc}</p>

                <p className="text-blue-600 font-semibold mt-2">
                  Read More →
                </p>

              </div>
            </Link>
          ))}

        </div>

      </div>
    </div>
  );
};

export default Blog;