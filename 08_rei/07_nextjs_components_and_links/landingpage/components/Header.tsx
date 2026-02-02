"use client";
import Link from "next/link";

//## import { usePathname } from "next/navigation";
//### Kurz gesagt: usePathname ist ein Hook, der deiner Komponente sagt, auf welcher Seite (URL) sich der Benutzer gerade befinde
// ###
import { usePathname } from "next/navigation";
// ### Server Component
// ### Kein useState, kein useEffect, kein onClick
// ###
// ### Link (aus next/link)	Für Client-seitige Navigation (kein Page-Refresh!)
// ### (Wenn )isActive  : "text-red-600 border-b-2", Der Nutzer sieht sofort: „Ich bin hier.“
// ### (Wenn NICHT) isActiv: "hover:text-red-600 text-gray-600"
// ###
export default function Header() {
  const pathname = usePathname();
  const links = [
    {
      href: "/",
      link: "Home",
    },
    {
      href: "/reise",
      link: "Reise",
    },
    {
      href: "/about",
      link: "Über uns",
    },
    {
      href: "/contact",
      link: "Kontakt",
    },
  ];
  return (
    <header className="bg-white/80 backdrop-blur-md border-b sticky top-0 z-50 text-slate-800 shadow-sm">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="font-bold text-2xl flex items-center gap-2">
          <span className="text-red-600"> Peru</span>Explore
        </Link>
        {/* ### Hier wird die Liste gerendert */}
        <div className="hidden md:flex space-x-8 font-medium">
          {links.map((l) => {
            const isActive = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`relative py-2 transition-all font-medium  duration-300 group ${
                  isActive
                    ? "text-red-600 border-b-2 border-red-600"
                    : "hover:text-red-600 text-gray-600"
                }`}
              >
                {l.link}
              </Link>
            );
          })}
        </div>
        <button className="bg-red-600 text-white px-5 py-2 rounded-full text-sm font-bold hover:bg-red-700 transition">
          Jetzt Buchen
        </button>
      </nav>
    </header>
  );
}
