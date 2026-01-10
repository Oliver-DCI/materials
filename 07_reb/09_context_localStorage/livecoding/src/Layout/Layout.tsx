import type { ReactNode } from "react";
import { useTheme } from "../context/ThemeContext";
import Card from "../ui/Card";
import Footer from "../components/Footer";
const Layout = ({ children }: { children: ReactNode }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div
      className={`min-h-screen transition-colors duration-500 flex flex-col ${
        theme === "dark" ? "bg-slate-900" : "bg-slate-100"
      }`}
    >
      {/* 
      ### Den Header kann man als Komponenet anlegen
      */}
      <header className="flex justify-center sticky top-0 z-100">
        <Card>
          <div className="flex item center justify-evenly gap-4">
            <div className="flex flex-row items-center gap-8">
              <h1 className="text-2xl font-bold">Prima-Reise</h1>
              <h1 className="text-xl font-bold italic">Entdecke die Welt</h1>
            </div>

            <button
              onClick={toggleTheme}
              className="flex items-center px-6 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-bold transition-all active:scale-95 shadow-lg shadow-amber-500/20"
            >
              <span className="text-sm font-bold uppercase tracking-widest hidden md:inline">
                {theme === "light" ? "Dark Mode" : "Light Mode"}
              </span>
              <span className="text-xl group-hover:rotate-12 transition-transform">
                {theme === "light" ? "🌙" : "☀️"}
              </span>
            </button>
          </div>
        </Card>
      </header>
      <main className="container mx-auto py-12 px-4 flex flex-col items-center flex-1">
        {children}
      </main>
      {/* 
      ### Den Footer kann man  auch als Komponenet anlegen
      */}

      {/* <footer
        className={`w-full py-10 text-center text-xs uppercase tracking-[0.3em] opacity-40 ${
          theme === "dark" ? "text-white" : "text-slate-900"
        }`}
      >
        © 2026
      </footer> */}

      <Footer />
    </div>
  );
};

export default Layout;
