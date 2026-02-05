import Link from "next/link";
import {
  LayoutDashboard,
  Users,
  FileText,
  CheckSquare,
  Sparkles,
  X,
} from "lucide-react";

const links = [
  { name: "Overview", href: "/", icon: LayoutDashboard },
  { name: "Users", href: "/users", icon: Users },
  { name: "Posts", href: "/posts", icon: FileText },
  { name: "Todos", href: "/todos", icon: CheckSquare },
  { name: "Pokemons", href: "/pokemons", icon: Sparkles },
  { name: "Comments", href: "/comments", icon: FileText },
  { name: "Photos", href: "/photos", icon: FileText },
];

// Wir fügen Props hinzu, damit das Layout die Sidebar steuern kann
interface AsideProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export default function Aside({ isOpen, setIsOpen }: AsideProps) {
  return (
    <>
      {/* 1. Overlay: Dunkelt den Hintergrund ab, wenn die Sidebar auf Mobile offen ist */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-sm lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* ### 2. Die eigentliche Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50 w-64 bg-slate-950 text-slate-300 flex flex-col border-r border-slate-800 shadow-xl
          transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"} 
          lg:translate-x-0 lg:fixed
        `}
      >
        {/* #### Logo Bereich */}
        <div className="flex h-20 items-center justify-between px-6 border-b border-slate-800/50">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-500/20">
              <Sparkles size={22} strokeWidth={2.5} />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              API <span className="text-indigo-400">Hub</span>
            </span>
          </div>

          {/* #### Schließen-Button (nur Mobile sichtbar) */}
          <button
            onClick={() => setIsOpen(false)}
            className="lg:hidden p-2 text-slate-500 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        {/* ### Navigation */}
        <nav className="flex-1 space-y-1 px-4 py-8 overflow-y-auto">
          {links.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)} // Schließt Sidebar bei Klick auf Link (Mobile)
              className="group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 hover:bg-slate-900 hover:text-white"
            >
              <item.icon
                size={20}
                className="text-slate-500 transition-colors group-hover:text-indigo-400"
              />
              {item.name}
            </Link>
          ))}
        </nav>

        {/* ### Sidebar Footer */}
        <div className="p-4 border-t border-slate-800">
          <div className="rounded-lg bg-slate-900 p-3 text-xs text-slate-500">
            Logged in as{" "}
            <span className="text-slate-300 font-semibold italic">Antonio</span>
          </div>
        </div>
      </aside>
    </>
  );
}
