import Link from "next/link";
import { Coffee, LogOut } from "lucide-react"; // Icons importieren
import { getSession } from "@/lib/auth-utils"; // Später wieder einkommentieren
import CartCounter from "./CardCounter";

export const Header = async () => {
  // ### Für den Test lassen wir das hier, später nutzen wir await getSession()
  const user = { name: "", roles: "" };

  return (
    <header className="bg-slate-700 text-white flex flex-row items-center justify-between sticky top-0 z-[100] px-6 py-4 shadow-lg">
      {/* Logo Bereich */}
      <div className="flex items-center gap-8">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-orange-500 p-1.5 rounded-lg group-hover:bg-orange-600 transition">
            <Coffee size={24} className="text-white" />
          </div>
          <h1 className="text-xl font-bold tracking-tight hover:text-blue-400 transition">
            Caffee<span className="text-orange-500">Maker</span>
          </h1>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/product" className="hover:text-blue-300 transition">
            Produkte
          </Link>
          <Link href="/about" className="hover:text-blue-300 transition">
            About
          </Link>
          <Link href="/contact" className="hover:text-blue-300 transition">
            Kontakt
          </Link>
        </nav>
      </div>

      <div className="flex items-center gap-4">
        {/* Warenkorb */}
        <Link href="/checkout" className="relative cursor-pointer group px-2">
          <span className="flex items-center gap-2 group-hover:text-blue-300 transition text-sm">
            🛒 <span className="hidden sm:inline">Warenkorb</span>
            <CartCounter />
          </span>
        </Link>

        <span className="text-slate-500">|</span>

        {/* Authentifizierung */}
        <nav className="flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-4">
              <div className="flex flex-col items-end">
                <span className="text-xs text-slate-400 uppercase font-bold">
                  {user.roles}
                </span>
                <span className="text-sm text-blue-300 font-medium italic">
                  {user.name}
                </span>
              </div>

              {user.roles === "admin" && (
                <Link
                  href="/admin"
                  className="text-xs bg-amber-600 px-3 py-1.5 rounded-md hover:bg-amber-700 font-bold transition shadow-sm"
                >
                  Dashboard
                </Link>
              )}

              {/* Logout Button (muss später eine Server Action triggern) */}
              <button className="p-2 hover:bg-slate-600 rounded-full transition text-red-400">
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <div className="flex gap-2">
              <Link
                href="/login"
                className="text-sm hover:text-blue-300 transition px-2 py-1"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="text-sm bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
              >
                Register
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
