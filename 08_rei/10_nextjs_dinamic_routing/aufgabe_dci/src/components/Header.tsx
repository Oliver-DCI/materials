import React from "react";
import Link from "next/link";
export default function Header() {
  const links = [
    { href: "/home", link: "Home" },
    { href: "/events", link: "Events" },
    { href: "/about", link: "About" },
    { href: "/publications", link: "Publications" },
  ];
  return (
    <header className="bg-amber-300 p-10">
      <nav>
        <ul className="flex justify-between items-center">
          {links.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.link}
            </Link>
          ))}
        </ul>
      </nav>
    </header>
  );
}
