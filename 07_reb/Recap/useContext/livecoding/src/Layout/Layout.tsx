import type { ReactNode } from "react";
import { useTheme } from "../context/ThemeContext";

const Layout = ({ children }: { children: ReactNode }) => {
  const { theme, toggleTheme } = useTheme();
  return (
    <>
      <header>
        <div
          className={`bg-gray-300 text-gray-800 flex flex-col items-center justify-center p-6 ${
            theme === "dark"
              ? "bg-gray-900 text-white"
              : "bg-white text-gray-900 "
          }`}
        >
          <button
            onClick={toggleTheme}
            className="px-3 py-2 bg-amber-500 text-white rounded"
          >
            {" "}
            {theme === "light" ? "dark (Mond)" : "light (Sonne)"}
          </button>
        </div>
      </header>
      <main className="mx-auto py-12 px-4 flex flex-col items-center">
        {children}
      </main>
    </>
  );
};

export default Layout;
