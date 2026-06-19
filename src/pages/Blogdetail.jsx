import React from "react";
import { useParams, Link } from "react-router-dom";

const blogs = [
  {
    id: 1,
    title: "Top 10 Beaches in Goa",
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    content: "Goa is famous for beaches, nightlife and water sports.",
  },
  {
    id: 2,
    title: "Manali Travel Guide",
    img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    content: "Manali has snow mountains, adventure sports and beautiful valleys.",
  },
];

const Blogdetail = () => {
  const { id } = useParams();

  const blog = blogs.find((b) => b.id === Number(id));

  if (!blog) return <div className="p-10">Blog not found</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-10">
      <div className="max-w-3xl mx-auto">

        <img src={blog.img} className="rounded-xl mb-6" />

        <h1 className="text-3xl font-bold">{blog.title}</h1>

        <p className="mt-4 text-gray-700">{blog.content}</p>

        <Link to="/blogs" className="text-blue-600 mt-6 block">
          ← Back to Blogs
        </Link>

      </div>
    </div>
  );
};

export default Blogdetail;