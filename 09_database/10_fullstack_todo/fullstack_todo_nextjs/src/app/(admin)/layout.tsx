import Link from "next/link";
import { LayoutDashboard, Users, ClipboardList, ArrowLeft } from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#020617] text-slate-200">
      {/* Sidebar - Oben auf Mobile, Seitlich auf Desktop */}
      <aside className="w-full md:w-64 bg-[#0f172a] border-b md:border-b-0 md:border-r border-slate-800 flex flex-col shrink-0">
        <div className="p-6">
          <Link
            href="/"
            className="flex items-center gap-2 text-cyan-500 font-bold text-xl mb-4 md:mb-8 group"
          >
            <ArrowLeft
              size={20}
              className="group-hover:-translate-x-1 transition-transform"
            />
            <span>MyTools Admin</span>
          </Link>

          <nav className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-2 md:pb-0">
            <Link
              href="/admin"
              className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 font-medium whitespace-nowrap"
            >
              <LayoutDashboard size={18} /> Dashboard
            </Link>
            <Link
              href="/admin/users"
              className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition-all whitespace-nowrap"
            >
              <Users size={18} /> Benutzer
            </Link>
            <Link
              href="/admin/todos"
              className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition-all whitespace-nowrap"
            >
              <ClipboardList size={18} /> Alle Todos
            </Link>
          </nav>
        </div>
      </aside>

      {/* Hauptinhalt - Zentrierter Container für Einheitlichkeit */}
      <main className="flex-1 p-4 md:p-8 lg:p-12 overflow-y-auto">
        <div className="max-w-6xl mx-auto w-full space-y-8">{children}</div>
      </main>
    </div>
  );
}
