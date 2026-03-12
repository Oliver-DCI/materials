import { auth } from "@/app/api/auth/[...nextauth]/route";
import { User } from "@/models/index";
import { redirect } from "next/navigation";
import { Users, Mail, Shield, Calendar, Hash, UserCircle } from "lucide-react";

export default async function UsersPage() {
  const session = await auth();

  if (!session?.user || (session.user as any).role !== "admin") {
    redirect("/");
  }

  const rawUsers = await User.findAll({
    order: [["createdAt", "DESC"]],
  });

  const users = rawUsers.map((u) => u.get({ plain: true }));

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header Bereich */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3 tracking-tight">
            <Users className="text-cyan-500" size={32} />
            Benutzerverwaltung
          </h1>
          <p className="text-slate-400 mt-1">
            Übersicht aller registrierten Konten im System.
          </p>
        </div>
        <div className="bg-slate-900/50 px-5 py-2 rounded-2xl border border-slate-800 flex items-center gap-3 self-start">
          <span className="text-slate-500 text-sm font-medium">
            Registriert:
          </span>
          <span className="text-cyan-400 font-bold text-lg">
            {users.length}
          </span>
        </div>
      </div>

      {/* Grid Container für User-Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {users.map((u) => (
          <div
            key={u.id}
            className="group relative bg-[#0f172a] border border-slate-800 rounded-3xl p-6 hover:border-cyan-500/50 transition-all hover:shadow-[0_0_30px_rgba(6,182,212,0.05)] overflow-hidden"
          >
            {/* Dekorativer Hintergrund-Effekt */}
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-cyan-500/5 blur-2xl rounded-full group-hover:bg-cyan-500/10 transition-colors" />

            <div className="flex items-start justify-between mb-5">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center text-cyan-500 group-hover:scale-110 transition-transform">
                  <UserCircle size={28} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-100 leading-tight">
                    {u.username || "Gast-User"}src/test/globals.css
                    src/test/layout.tsx src/test/page.tsx
                  </h3>
                  <span className="text-slate-500 text-xs font-mono">
                    ID: #{u.id}
                  </span>
                </div>
              </div>

              {/* Role Badge */}
              <span
                className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${
                  u.role === "admin"
                    ? "bg-amber-500/10 text-amber-500 border-amber-500/20"
                    : "bg-slate-800 text-slate-400 border-slate-700"
                }`}
              >
                {u.role}
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-slate-400 group-hover:text-slate-200 transition-colors">
                <Mail size={16} className="text-slate-600" />
                <span className="text-sm truncate">{u.email}</span>
              </div>

              <div className="flex items-center gap-3 text-slate-400">
                <Calendar size={16} className="text-slate-600" />
                <span className="text-sm">
                  Dabei seit:{" "}
                  {new Date(u.createdAt).toLocaleDateString("de-DE", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })}
                </span>
              </div>
            </div>

            {/* Quick Action Footer (Optional) */}
            <div className="mt-6 pt-5 border-t border-slate-800/50 flex justify-end">
              <button className="text-xs font-bold text-slate-500 hover:text-red-400 transition-colors uppercase tracking-widest">
                User bearbeiten
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
