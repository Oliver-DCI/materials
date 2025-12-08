//import React from "react";
import { NavLink } from "react-router-dom";

const links = [
  { name: "Post", to: "posts" },
  { name: "Users", to: "users" },
  { name: "Tags", to: "tags" },
];

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `text-base font-medium transition duration-200 hover:text-gray-900 p-2 
            ${
              isActive
                ? "text-violet-600 font-bold bg-red-50 p-2 underline"
                : "text-violet-500 no-underline bg-red-50"
            }`;

const Navbar = () => {
  return (
    <header className=" bg-violet-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between p-8">
          {/*  <nav className="hidden md:flex md:space-x-10 items-center">*/}
          <nav className="hidden md:flex flex-1 justify-center">
            <ul className="flex items-center gap-5 ">
              {links.map((link) => (
                <li key={link.name}>
                  <NavLink to={link.to} className={linkClass}>
                    {link.name}
                  </NavLink>
                </li>
              ))}
            </ul>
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
