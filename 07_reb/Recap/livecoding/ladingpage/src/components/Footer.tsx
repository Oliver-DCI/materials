//import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-rose-100/70 border-t mt-12">
      <div className="max-w-6xl mx-auto px-6 py-8 text-sm text-gray-600 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          © {new Date().getFullYear()} Orchid & Co. — Kleine Manufaktur für
          Orchideen
        </div>
        <div className="flex gap-4">
          <Link to="/" className="hover:underline">
            AGB
          </Link>
          <Link to="/" className="hover:underline">
            Datenschutz
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
