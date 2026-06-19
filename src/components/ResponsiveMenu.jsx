import React from "react";
import { NavLink } from "react-router-dom";

const ResponsiveMenu = ({ showMenu, setShowMenu, navbarLinks }) => {
  return (
    <div
      className={`fixed top-0 left-0 h-screen w-[280px] bg-white shadow-xl z-[999]
      transition-transform duration-300
      ${showMenu ? "translate-x-0" : "-translate-x-full"}`}
    >

      {/* HEADER */}
      <div className="bg-blue-600 text-white p-6">
        <h2 className="text-xl font-bold">Hello User 👋</h2>
        <p>Premium User</p>
        <p className="mt-1 text-sm">📞 +91 123456789</p>
      </div>

      {/* LINKS */}
      <div className="p-6 flex flex-col gap-5 text-lg">
        {navbarLinks.map((item) => (
          <NavLink
            key={item.id}
            to={item.link}
            onClick={() => setShowMenu(false)}
            className="hover:text-blue-500"
          >
            {item.name}
          </NavLink>
        ))}
      </div>

    </div>
  );
};

export default ResponsiveMenu;