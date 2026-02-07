//'use client'
import Link from "next/link";
import { FaInstagram, FaFacebookF, FaXTwitter } from "react-icons/fa6";
import { HiOutlineMail, HiOutlineLocationMarker } from "react-icons/hi";

// ### Kein Server Component
// ## Kein useState, kein useEffect, kein onClick

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-gray-300 py-12 border-t border-slate-800 mt-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* ### Spalte 1: Über uns */}
          <div>
            <h3 className="text-white text-xl font-bold mb-4 italic">
              <span className="text-red-600">Peru</span>Explore
            </h3>
            <p className="text-sm leading-relaxed">
              Deine Experten für unvergessliche Abenteuer in den Anden. Wir
              bringen dich zu den verborgenen Schätzen Perus – von Cusco bis in
              den tiefen Amazonas.
            </p>
          </div>

          {/* Spalte 2: Kontakt Info */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-lg">Kontakt</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <HiOutlineMail className="text-red-500" size={20} />
                <a
                  href="mailto:visit-peru@test.de"
                  className="hover:text-white transition"
                >
                  visit-peru@test.de
                </a>
              </li>
              <li className="flex items-start gap-3">
                <HiOutlineLocationMarker
                  className="text-red-500 mt-1"
                  size={20}
                />
                <span>
                  Av. Machu Picchu 123,
                  <br />
                  Cusco, Peru
                </span>
              </li>
            </ul>
          </div>

          {/* Spalte 3: Social Media & Newsletter */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-lg">Folge uns</h4>
            <div className="flex gap-4 mb-6">
              <a
                href="#"
                className="p-3 bg-slate-800 rounded-full hover:bg-red-600 hover:text-white transition group"
              >
                <FaInstagram size={20} />
              </a>
              <a
                href="#"
                className="p-3 bg-slate-800 rounded-full hover:bg-red-600 hover:text-white transition"
              >
                <FaXTwitter size={20} />
              </a>
              <a
                href="#"
                className="p-3 bg-slate-800 rounded-full hover:bg-red-600 hover:text-white transition"
              >
                <FaFacebookF size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright Bereich */}
        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-sm text-gray-500">
          <p className="text-2xl text-blue-700">zum Studiumzweck</p>
          <p>
            © {new Date().getFullYear()} PeruExplore Travel. Alle Rechte
            vorbehalten.
          </p>
          <div className="mt-2 space-x-4">
            <Link href="/privacy" className="hover:text-gray-300">
              Datenschutz
            </Link>
            <Link href="/terms" className="hover:text-gray-300">
              AGB
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
