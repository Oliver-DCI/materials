import { useState } from "react";
import { Menu } from "lucide-react";
type MainHeaderProps = {
  setIsOpen: (open: boolean) => void;
};
export default function MainHeader({ setIsOpen }: MainHeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between bg-white/80 px-4 lg:px-8 backdrop-blur-md border-b border-slate-200">
      {/* ### Dieser Button öffnet die Sidebar auf Mobile */}
      <button
        onClick={() => setIsOpen(true)}
        className="lg:hidden p-2 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors"
      >
        <Menu size={24} />
      </button>

      <div className="text-sm font-medium text-slate-400">
        Dashboard <span className="mx-2">/</span>{" "}
        <span className="text-slate-900">Overview</span>
      </div>

      <div className="h-10 w-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold shadow-lg shadow-indigo-200">
        A
      </div>
    </header>
  );
}
