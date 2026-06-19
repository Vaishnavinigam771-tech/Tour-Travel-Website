import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./pages/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Blogs from "./pages/Blog";
import BlogsDetails from "./pages/Blogdetail";
import Place from "./pages/place";
import Nopage from "./pages/Nopage";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Layout />}>

          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="blogs" element={<Blogs />} />
          <Route path="blogs/:id" element={<BlogsDetails />} />

          {/* PLACES ROUTE */}
          <Route path="places" element={<Place />} />

          <Route path="*" element={<Nopage />} />

        </Route>

      </Routes>
    </BrowserRouter>
  );
};

export default App;