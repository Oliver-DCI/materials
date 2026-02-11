"use client";

import Link from "next/link";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

// 1. Arrays für die Daten definieren
const navLinks = [
  { name: "Home", href: "/" },
  { name: "Über uns", href: "/about" },
  { name: "Kontakt", href: "/contact" },
];

const socialLinks = [
  { href: "#", icon: <FaFacebookF size={20} />, label: "Facebook" },
  { href: "#", icon: <FaInstagram size={20} />, label: "Instagram" },
  { href: "#", icon: <FaTwitter size={20} />, label: "Twitter" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-10 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {/* Sektion 1: Kontakt */}
          <div>
            <h2 className="text-lg font-semibold text-white">Hausverwaltung</h2>
            <p className="mt-2 text-sm text-slate-400">
              Berliner Straße 12
              <br />
              12043 Berlin, Deutschland
            </p>
            <p className="mt-2 text-sm text-gray-300">
              Email:{" "}
              <Link
                href="mailto:loco@gmx.de"
                className="text-red-500 hover:text-sky-400 transition-colors"
              >
                admin@gmx.de
              </Link>
            </p>
          </div>

          {/* Sektion 2: Navigation (Mapped) */}
          <div>
            <h2 className="text-xl font-bold text-white">Navigation</h2>
            <ul className="mt-2 space-y-2 text-sm">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="hover:text-sky-400 transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sektion 3: Social Media (Mapped) */}
          <div>
            <h2 className="text-xl font-bold text-slate-400 hover:text-red-500 hover:text-red-500">
              Folge uns
            </h2>
            <div className="mt-3 flex space-x-6">
              {socialLinks.map((social, index) => (
                <Link
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="hover:text-sky-400 transition-colors duration-200"
                >
                  {social.icon}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 mt-8 pt-4 text-center text-xs sm:text-sm text-gray-400">
          © {new Date().getFullYear()} Fotos . Alle Rechte vorbehalten.
        </div>
      </div>
    </footer>
  );
}
