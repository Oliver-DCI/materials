import type { ReactNode } from "react";
import { useTheme } from "../context/ThemeContext";

const Card = ({ children }: { children?: ReactNode }) => {
  const { theme } = useTheme();
  return (
    <div
      className={`w-full p-6 rounded-3xl shadow-2xl transition-all duration-500 border-2 ${
        theme === "dark"
          ? "bg-slate-800 border-slate-600 shadow-blue-900/20 text-white"
          : "bg-white border-amber-100 shadow-amber-900/10 text-slate-900"
      }`}
    >
      {children}
    </div>
  );
};

export default Card;
