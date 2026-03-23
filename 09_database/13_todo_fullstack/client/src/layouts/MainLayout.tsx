//import React from 'react'
import { Sparkles } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { Link, Outlet, useNavigate } from "react-router-dom";

const MainLayout = () => {
  const navigate = useNavigate();
  const { logout, role, token, user } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const displayName = user?.username || "Gast";
  const initial = displayName.charAt(0).toUpperCase();
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 transition-colors duration-300">
      {/* HEADER / NAVBAR */}
      <header className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 bg-slate-900/80 dark:bg-slate-800 shadow-md border-b border-gray-200 dark:border-slate-700">
        {/* Logo & Links */}
        <div className="flex items-center gap-8">
          <Link
            to="/"
            className="text-xl font-bold text-blue-600 dark:text-blue-600 flex items-center gap-2"
          >
            <Sparkles />
            <span className="hidden sm:inline">MyTodo</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 font-medium text-gray-50 dark:text-gray-300">
            {/*             <Link to="/" className="hover:text-blue-500 transition-colors">
              Home
            </Link>
 */}
            {token && (
              <>
                {/* Profil ist für jeden Sichtbar, der einen Token hat */}
                <Link
                  to="/profile"
                  className="hover:text-blue-500 transition-colors"
                >
                  Profile
                </Link>

                {/* "Meine Todos" für User UND Admins anzeigen */}
                {(role === "user" || role === "admin") && (
                  <Link
                    to="/todo"
                    className="hover:text-blue-500 transition-colors"
                  >
                    Meine Todos
                  </Link>
                )}

                {/* Admin Panel EXKLUSIV für Admins */}
                {role === "admin" && (
                  <>
                    <Link
                      to="/admin"
                      className="text-amber-500 hover:text-amber-600 font-bold border-l pl-6 border-gray-300 dark:border-slate-600"
                    >
                      Admin Panel
                    </Link>
                    <Link
                      to="/users"
                      className="text-amber-500 hover:text-amber-600 font-bold border-l pl-6 border-gray-300 dark:border-slate-600"
                    >
                      Users
                    </Link>
                  </>
                )}
              </>
            )}
          </nav>
        </div>

        {/* Actions (Darkmode, User, Auth) */}
        <div className="flex items-center gap-4">
          {token ? (
            <div className="flex items-center gap-4 ml-2 pl-4 border-l border-gray-200 dark:border-slate-700">
              <div
                className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold shadow-lg"
                title={user?.username || "User"}
              >
                {initial}
              </div>
              <button
                onClick={handleLogout}
                className="hidden sm:block px-4 py-2 text-sm font-semibold text-gray-50 dark:text-red-400 bg-red-600/80 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="text-gray-50 dark:text-gray-300 hover:text-blue-500"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </header>
      <main className="min-h-[calc(100vh-64px)] bg-linear-to-b from-blue-50 to-blue-100/60">
        <div className="container mx-auto px-4 py-12 max-w-7xl">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default MainLayout;
