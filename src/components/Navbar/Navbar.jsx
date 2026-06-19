import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import ResponsiveMenu from "../ResponsiveMenu";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);

  const navbarLinks = [
    { id: 1, name: "Home", link: "/" },
    { id: 2, name: "Blogs", link: "/blogs" },
    { id: 3, name: "Best Places", link: "/places" },
    { id: 4, name: "About", link: "/about" },
  ];

  const linkStyle = ({ isActive }) =>
    `relative px-3 py-2 font-medium transition-all duration-300
    ${
      isActive
        ? "text-blue-600"
        : "text-gray-700 hover:text-blue-600"
    }

    before:content-[''] before:absolute before:left-0 before:-bottom-1
    before:h-[2px] before:w-0 before:bg-blue-500
    before:transition-all before:duration-300
    hover:before:w-full
    ${isActive ? "before:w-full" : ""}`;

  return (
    <>
      {/* NAVBAR */}
      <div className="fixed top-0 left-0 w-full z-50">

        <div className="bg-white/70 backdrop-blur-xl shadow-lg border-b border-white/30">

          <div className="container mx-auto px-4 py-3 flex justify-between items-center">

            {/* LOGO */}
            <Link to="/" className="flex items-center gap-2 group">
              <img
                src="https://static.vecteezy.com/system/resources/previews/025/434/327/original/travel-logo-design-template-for-travel-company-vector.jpg"
                className="h-14 object-contain group-hover:scale-110 transition duration-300"
              />

              <span className="font-bold text-xl text-blue-600 tracking-wide">
                Travel
              </span>
            </Link>

            {/* LINKS */}
            <div className="hidden md:flex gap-10 items-center">

              {navbarLinks.map((item) => (
                <NavLink
                  key={item.id}
                  to={item.link}
                  className={linkStyle}
                >
                  {item.name}
                </NavLink>
              ))}

            </div>

            {/* BUTTON */}
            <button
              onClick={() => setShowMenu(true)}
              className="bg-gradient-to-r from-blue-600 to-sky-500 text-white px-5 py-2 rounded-full shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              Menu
            </button>

          </div>
        </div>
      </div>

      {/* SIDEBAR */}
      <ResponsiveMenu
        showMenu={showMenu}
        setShowMenu={setShowMenu}
        navbarLinks={navbarLinks}
      />
    </>
  );
};

export default Navbar;