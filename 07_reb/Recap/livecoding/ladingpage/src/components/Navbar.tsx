import React from "react";
import { Link, NavLink } from "react-router-dom";

const links = [
  { name: "about", to: "about" },
  { name: "contact", to: "contact" },
  { name: "service", to: "service" },
  { name: "shop", to: "shop" },
];

const activClass = ({ isActive }: { isActive: boolean }) =>
  `text-base font-medium transition duration-200 hover:text-gray-900 p-2 
            ${
              isActive
                ? "text-violet-600 font-bold bg-red-50 p-2 underline"
                : "text-violet-500 no-underline bg-red-50"
            }`;

const Navbar = () => {
  return (
    <header className="shadow-lg">
      <div className="max-w-6xl mx-auto flex items-center justify-center gap-10 py-4">
        <Link to="/" className="text-2xl font-semibold ">
          🌸 Orchid & co
        </Link>

        <nav className="space-x-10">
          <ul className="flex items-center  gap-4">
            {links.map((l) => (
              <li key={l.name}>
                <NavLink to={l.to} className={activClass}>
                  {l.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <NavLink
            to="/login"
            className="px-4 py-2 rounded bg-indigo-500 text-white"
          >
            Sign Up
          </NavLink>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
