import React from "react";
import { Link, NavLink } from "react-router-dom";
const Navbar = () => {
  return (
    <header className="bg-gray-900 p-6 text-white flex  justify-between">
      <div className="">Logo</div>
      <nav className="flex justify-around gap-30">
        <div className="flex justify-around gap-5">
          <NavLink
            to="/"
            className={({ isActive }) =>
              // Bei Aktiv: Weiße, fette Schrift
              isActive
                ? "text-blue-700 font-bold"
                : // Bei Inaktiv: Helle graue Schrift
                  "text-gray-300"
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/shop"
            className={({ isActive }) =>
              // Bei Aktiv: Weiße, fette Schrift
              isActive
                ? "text-blue-700 font-bold"
                : // Bei Inaktiv: Helle graue Schrift
                  "text-gray-300"
            }
          >
            Shop
          </NavLink>
        </div>
        <div className="flex justify-around gap-5">
          <NavLink
            to="/register"
            className={({ isActive }) =>
              // Bei Aktiv: Weiße, fette Schrift
              isActive
                ? "text-blue-700 font-bold"
                : // Bei Inaktiv: Helle graue Schrift
                  "text-gray-300"
            }
          >
            Register
          </NavLink>
          <NavLink
            to="/login"
            className={({ isActive }) =>
              // Bei Aktiv: Weiße, fette Schrift
              isActive
                ? "text-blue-700 font-bold"
                : // Bei Inaktiv: Helle graue Schrift
                  "text-gray-300"
            }
          >
            Login
          </NavLink>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
