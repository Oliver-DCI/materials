import Link from "next/link";
import { LayoutDashboard, Home, LogIn } from "lucide-react";

export default async function Navbar() {
  const user = await {username: "jana"}

  return (
    <header className="sticky top-0 z-50 w-full bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Bereich */}
          <Link
            href="/"
            className="text-xl font-bold bg-linear-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
          >
            MyPage
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-2 sm:gap-6">
            <Link
              href="/"
              className="flex items-center gap-1 text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              <Home size={16} className="hidden sm:block" />
              Home
            </Link>

            <Link
              href="/todo"
              className="flex items-center gap-1 text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              <LayoutDashboard size={16} className="hidden sm:block" />
              Todo
            </Link>

            <span className="text-slate-700">|</span>

            {user ? (
              <div className="flex items-center gap-3">
                <span className="hidden md:block text-sm font-semibold text-cyan-400">
                  Hallo {user.username}
                </span>
                {/* Logout button kommt hier */}
              </div>
            ) : (
              <Link
                href="/login"
                className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-bold rounded-lg transition-all shadow-lg shadow-red-900/20"
              >
                <LogIn size={16} />
                <span>Login</span>
              </Link>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
