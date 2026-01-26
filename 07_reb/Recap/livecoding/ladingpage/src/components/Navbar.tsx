import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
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
  const [isOpen, setIsOpen] = useState(false);
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      {/* <div className="max-w-6xl mx-auto flex items-center justify-center gap-10 py-4"> */}
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* 1. Logo */}
          <Link
            to="/"
            className="text-xl font-bold flex items-center gap-2 shrink-0"
          >
            <span className="text-2xl">🌸</span>
            <span className="hidden sm:block">Orchid & co</span>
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
          {/* 3. Action Buttons (Desktop + Mobile Toggle) */}
          <div className="flex items-center gap-4">
            <NavLink
              to="/login"
              className="hidden sm:block px-5 py-2 rounded-full bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition-all"
            >
              Sign Up
            </NavLink>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
            >
              {isOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
