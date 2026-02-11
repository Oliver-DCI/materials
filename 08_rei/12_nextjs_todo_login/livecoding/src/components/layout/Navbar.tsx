import React from "react";
import Link from "next/link";
import { getServerSession } from "next-auth"; // WICHTIG: Session vom Server holen
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import LogoutButton from "@/components/ui/LogoutButton";
import {
  LogIn,
  UserPlus,
  User,
  LayoutDashboard,
  ClipboardList,
  Home,
  HomeIcon,
  Contact2Icon,
} from "lucide-react";

const links = [
  {
    href: "/",
    label: "Home",
    icon: <HomeIcon size={16} className="hidden sm:block" />,
  },
  {
    href: "/contact",
    label: "Kontakt",
    icon: <Contact2Icon size={16} className="hidden sm:block" />,
  },
];

const userLinks = [{ href: "/todo", label: "Todo", icon: ClipboardList }];

export default async function Navbar() {
  // Echte Session vom Server abrufen
  const session = await getServerSession(authOptions);
  const user = session?.user;

  return (
    <header className="bg-slate-900/80 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50 text-gray-100 shadow-lg">
      <nav className="container mx-auto px-4 md:px-6 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link
          href="/"
          className="text-xl font-bold bg-linear-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent hover:opacity-80 transition-opacity"
        >
          <span className="text-amber-500 pr-2">🗓️</span>MyPage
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
              <li className="flex items-center gap-2 px-3 py-1.5 bg-slate-800 rounded-full border border-slate-700 ml-2">
                <User size={14} className="text-cyan-400" />
                <span className="text-xs text-slate-200 max-w-25 truncate">
                  {user.name || user.email}
                </span>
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
