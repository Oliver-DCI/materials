import React from "react";
import Link from "next/link";
import { auth } from "@/app/api/auth/[...nextauth]/route";
import { LogIn, UserPlus, User, ClipboardList, HomeIcon } from "lucide-react";
import LogoutButton from "../ui/LogoutButton";

const links = [
  {
    href: "/",
    label: "Home",
    icon: <HomeIcon size={16} className="hidden sm:block" />,
  },
];

const userLinks = [{ href: "/todo", label: "Todo", icon: ClipboardList }];

export default async function Navbar() {
  // Echte Session vom Server abrufen
  const session = await auth();
  const user = session?.user;

  return (
    <header className="bg-slate-900/80 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50 text-gray-100 shadow-lg">
      <nav className="container mx-auto px-4 md:px-6 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link
          href="/"
          className="text-xl font-bold bg-linear-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent hover:opacity-80 transition-opacity"
        >
          <span className="text-amber-500 pr-1">🗓️</span>MyPage
        </Link>

        {/* Navigation Links */}
        <ul className="flex items-center gap-3 md:gap-6 text-sm font-medium">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="text-slate-300 hover:text-cyan-400 transition-colors py-2 flex gap-1"
              >
                {l.icon}
                {l.label}
              </Link>
            </li>
          ))}

          {/* Trenner */}
          <li className="h-4 w-px bg-slate-700 hidden sm:block" />

          {user ? (
            <>
              {/* User spezifische Links */}
              {userLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-2 text-slate-300 hover:text-cyan-400 transition-all group"
                  >
                    <link.icon
                      size={18}
                      className="group-hover:scale-110 transition-transform"
                    />
                    <span className="hidden sm:inline">{link.label}</span>
                  </Link>
                </li>
              ))}

              {/* User Badge */}
              <li className="flex items-center gap-3 px-3 py-1.5 bg-slate-800/50 rounded-full border border-slate-700 ml-2 hover:bg-slate-800 transition-colors">
                {/* Der runde Avatar mit dem Anfangsbuchstaben */}
                <div className="w-7 h-7 flex items-center justify-center bg-cyan-500 rounded-full text-slate-900 font-bold text-xs uppercase shadow-[0_0_10px_rgba(6,182,212,0.3)]">
                  {user.username ? user.username.charAt(0) : <User size={14} />}
                </div>

                {/* Der Name als Text */}
                <span className="text-sm font-medium text-slate-200 max-w-25 truncate">
                  {user.username || "Gast"}
                </span>

                {/* Optional: Ein kleiner Indikator für Admins */}
                {user.role === "admin" && (
                  <span
                    className="flex h-2 w-2 rounded-full bg-amber-500 animate-pulse"
                    title="Admin"
                  ></span>
                )}
              </li>

              <li>
                <LogoutButton />
              </li>
            </>
          ) : (
            <>
              {/* Login & Register (Sichtbar wenn nicht eingeloggt) */}
              <li>
                <Link
                  href="/login"
                  className="flex items-center gap-2 px-3 py-2 text-slate-300 hover:bg-slate-800 rounded-lg transition-all"
                >
                  <LogIn size={18} />
                  <span>Login</span>
                </Link>
              </li>

              <li>
                <Link
                  href="/register"
                  className="flex items-center gap-2 px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-500 transition-all shadow-md shadow-cyan-900/20 active:scale-95"
                >
                  <UserPlus size={18} />
                  <span className="hidden sm:inline">Register</span>
                </Link>
              </li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
}
