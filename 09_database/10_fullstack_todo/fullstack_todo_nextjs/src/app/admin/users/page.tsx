import { auth } from "@/app/api/auth/[...nextauth]/route";
import { User } from "@/models";
import { redirect } from "next/navigation";
import { Users, Mail, Shield, Calendar, UserCircle, Hash } from "lucide-react";

export default async function UsersPage() {
  const session = await auth();

  if (!session?.user || (session.user as any).role !== "admin") {
    redirect("/");
  }

  // ### 1. Abfrage der Datenbank
  // Wir holen alle User-Datensätze und sortieren sie nach dem Erstellungsdatum (Neueste zuerst).
  // 'rawUsers' enthält hier noch "Model-Instanzen" – das sind komplexe Objekte mit
  // vielen Sequelize-internen Funktionen (wie .save(), .update(), etc.).
  const rawUsers: User[] = await User.findAll({
    order: [["createdAt", "DESC"]],
  });

  // ### 2. Umwandlung in reine JavaScript-Objekte (Plain Objects)
  // .get({ plain: true }) entfernt den gesamten Sequelize-Overhead (Metadaten, SQL-Funktionen).
  // Zurück bleibt ein sauberes JSON-ähnliches Objekt, das nur noch die reinen Tabellendaten enthält.
  const users = rawUsers.map((u) => u.get({ plain: true }));

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header Bereich */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white flex items-center gap-3 tracking-tight">
            <div className="p-2 bg-cyan-500/10 rounded-lg">
              <Users className="text-cyan-500" size={28} />
            </div>
            Benutzerverwaltung
          </h1>
          <p className="text-slate-400 mt-2 max-w-md">
            Übersicht und Kontrolle über alle registrierten Konten im System.
          </p>
        </div>

        <div className="inline-flex items-center gap-3 bg-slate-900 px-5 py-2.5 rounded-2xl border border-slate-800 shadow-inner self-start">
          <span className="text-slate-500 text-sm font-medium uppercase tracking-wider">
            User gesamt
          </span>
          <span className="h-6 w-px bg-slate-800" />
          <span className="text-cyan-400 font-black text-xl leading-none">
            {users.length}
          </span>
        </div>
      </div>

      {/* Grid statt Tabelle */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {users.map((u) => (
          <div
            key={u.id}
            className="group relative bg-[#0f172a] border border-slate-800 rounded-3xl p-6 hover:border-cyan-500/40 transition-all duration-300 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] overflow-hidden"
          >
            {/* Dekoratives Hintergrund-Element */}
            <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
              <Hash size={80} />
            </div>

            <div className="relative flex flex-col h-full">
              {/* Top Row: User Avatar & Role */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center text-slate-400 group-hover:bg-cyan-500 group-hover:text-slate-950 transition-all duration-300 shadow-lg">
                    <UserCircle size={28} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
                      {u.username || "Anonymer User"}
                    </h3>
                    <p className="text-xs font-mono text-slate-500 mt-0.5">
                      ID: #{u.id}
                    </p>
                  </div>
                </div>

                <span
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-tighter border ${
                    u.role === "admin"
                      ? "bg-amber-500/10 text-amber-500 border-amber-500/20"
                      : "bg-slate-800 text-slate-400 border-slate-700"
                  }`}
                >
                  {u.role}
                </span>
              </div>

              {/* Middle Row: Info Details */}
              <div className="space-y-4 flex-1">
                <div className="flex items-center gap-3 p-3 bg-slate-950/50 rounded-xl border border-slate-800/50 group-hover:border-slate-800 transition-all">
                  <Mail size={16} className="text-cyan-500/70" />
                  <span className="text-sm text-slate-300 truncate font-medium">
                    {u.email}
                  </span>
                </div>

                <div className="flex items-center gap-3 px-3">
                  <Calendar size={16} className="text-slate-600" />
                  <span className="text-xs text-slate-500">
                    Registriert am:{" "}
                    <span className="text-slate-400">
                      {new Date(u.createdAt).toLocaleDateString("de-DE", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </span>
                </div>
              </div>

              {/* Bottom Row: Footer / Actions */}
              <div className="mt-6 pt-4 border-t border-slate-800/50 flex justify-between items-center">
                <div className="flex -space-x-1">
                  {/* Kleines visuelles Element für Status */}
                  <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]" />
                </div>
                <button className="text-[10px] font-bold text-slate-600 hover:text-cyan-400 uppercase tracking-widest transition-colors">
                  Details anzeigen
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
