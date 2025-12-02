//import React from "react";
import { NavLink } from "react-router-dom";
const Navbar = () => {
  return (
    <header className="navbar-component">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="shrink-0">
            <NavLink to="/" className="text-2xl font-extrabold text-gray-900">
              <span className="text-blue-700">Logo</span>
            </NavLink>
          </div>

          <nav className="hidden md:flex md:space-x-10 items-center">
            <div className="flex space-x-6">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `text-base font-medium transition duration-200 hover:text-gray-900 
              ${isActive ? "text-blue-700 font-bold" : "text-gray-600"}`
                }
              >
                Home
              </NavLink>
              <NavLink
                to="/shop"
                className={({ isActive }) =>
                  `text-base font-medium transition duration-200 hover:text-gray-900 
              ${isActive ? "text-blue-700 font-bold" : "text-gray-600"}`
                }
              >
                Shop
              </NavLink>
            </div>

            <div className="flex space-x-6 pl-10 border-l border-gray-200 ml-10">
              <NavLink
                to="/register"
                className={({ isActive }) =>
                  `text-base font-medium transition duration-200 hover:text-gray-900 
              ${isActive ? "text-blue-700 font-bold" : "text-gray-600"}`
                }
              >
                Register
              </NavLink>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `text-base font-medium transition duration-200 py-1 px-4 rounded-md border 
                ${
                  isActive
                    ? "border-blue-700 bg-blue-50 text-blue-700 font-bold"
                    : "border-blue-700 text-blue-700 hover:bg-blue-50"
                }`
                }
              >
                Login
              </NavLink>
            </div>
          </nav>

          <div className="md:hidden">
            <span className="text-sm text-gray-500">Menü</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
