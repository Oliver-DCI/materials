import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 mt-auto">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Über uns / Shop Info */}
          <div className="space-y-4">
            <h3 className="text-white text-lg font-bold">
              Caffee & Accessoires
            </h3>
            <p className="text-sm leading-relaxed text-slate-400">
              Dein Experte für erstklassigen Kaffee und exklusives
              Barista-Zubehör in Hamburg. Qualität und Leidenschaft in jeder
              Tasse.
            </p>
          </div>

          {/* Kontakt & Adresse */}
          <div className="space-y-4">
            <h3 className="text-white text-lg font-bold">Kontakt</h3>
            <ul className="text-sm space-y-2 text-slate-400">
              <li>Berliner Str. 12</li>
              <li>20457 Hamburg</li>
              <li className="pt-2">E-Mail: moin@caffee-shop.de</li>
              <li>Tel: 040 / 123 456 789</li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="space-y-4">
            <h3 className="text-white text-lg font-bold">Folge uns</h3>
            <div className="flex flex-col space-y-2 text-sm">
              <a
                href="#"
                className="hover:text-blue-400 transition flex items-center gap-2"
              >
                <span>𝕏</span> X (Twitter)
              </a>
              <a
                href="#"
                className="hover:text-blue-600 transition flex items-center gap-2"
              >
                <span>Facebook</span>
              </a>
              <a
                href="#"
                className="hover:text-pink-500 transition flex items-center gap-2"
              >
                <span>Instagram</span>
              </a>
            </div>
          </div>

          {/* Rechtliches & Geschäftsführung */}
          <div className="space-y-4">
            <h3 className="text-white text-lg font-bold">Rechtliches</h3>
            <ul className="text-sm space-y-2">
              <li>
                <Link
                  href="/impressum"
                  className="hover:text-white transition text-slate-400"
                >
                  Impressum
                </Link>
              </li>
              <li>
                <Link
                  href="/datenschutz"
                  className="hover:text-white transition text-slate-400"
                >
                  Datenschutz
                </Link>
              </li>
              <li className="pt-4 text-xs text-slate-500 uppercase tracking-wider">
                Geschäftsführung
              </li>
              <li className="text-sm text-slate-400">Hamburg Caffee GmbH</li>
            </ul>
          </div>
        </div>

        {/* Copyright Bereich */}
        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} Caffee & Accessoires Hamburg. Alle
            Rechte vorbehalten.
          </p>
        </div>
      </div>
    </footer>
  );
}
