import React from "react";
import { NavLink } from "react-router-dom";
const Navbar = () => {
  return (
    <header className="navbar-component">
      <nav>
        <ul className="flex justify-between">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) => `text-base
            hover:text-blue-600 pointer transition duration-200 font-bold
             
           ${isActive ? `text-pink-400` : `text-gray-400`}`}
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/one"
              className={({ isActive }) => `text-base
            hover:text-blue-600 pointer transition duration-200 font-bold
             
           ${isActive ? `text-pink-400` : `text-gray-400`}`}
            >
              ChildOne
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/two"
              className={({ isActive }) => `text-base
            hover:text-blue-600 pointer transition duration-200 font-bold
             
           ${isActive ? `text-pink-400` : `text-gray-400`}`}
            >
              ChildTwo
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/last"
              className={({ isActive }) => `text-base
            hover:text-blue-600 pointer transition duration-200 font-bold
             
           ${isActive ? `text-pink-400` : `text-gray-400`}`}
            >
              LastChild
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
