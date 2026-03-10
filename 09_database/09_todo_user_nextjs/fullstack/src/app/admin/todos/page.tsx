//import { authOptions } from "@/app/api/auth/[...nextauth]/route";
//import { getServerSession } from "next-auth";
//import {auth} from "@/app/api/auth/[...nextauth]/route"
import { auth } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import { getAllTodosForAdmin } from "@/services/adminTodo";

export default async function TodosPage() {
  const session = await auth();

  const user = session?.user as { role?: string } | null;

  // 🔐 Admin Schutz
  if (!user || user.role !== "admin") {
    redirect("/");
  }

  const todos = await getAllTodosForAdmin();

  // ✅ RICHTIGE BERECHNUNG
  const stats = {
    gesamt: todos.length,
    erledigt: todos.filter((t) => t.completed).length,
    offen: todos.filter((t) => !t.completed).length,
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold tracking-tight text-white">
            Admin Dashboard
          </h1>
          <p className="text-slate-400 mt-2">
            Übersicht aller erstellten Todos im System
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700">
            <p className="text-slate-400 text-sm">Gesamt</p>
            <p className="text-3xl font-bold">{stats.gesamt}</p>
          </div>

          <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700">
            <p className="text-slate-400 text-sm">Erledigt</p>
            <p className="text-3xl font-bold">{stats.erledigt}</p>
          </div>

          <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700">
            <p className="text-slate-400 text-sm">Offen</p>
            <p className="text-3xl font-bold">{stats.offen}</p>
          </div>
        </div>

        {/* Todo Liste */}
        <div className="space-y-4">
          {todos.map((todo) => (
            <div
              key={todo.id}
              className="bg-slate-800 border border-slate-700 rounded-2xl p-6 hover:border-cyan-500/50 transition-all duration-200"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-semibold text-white">
                    {todo.title}
                  </h3>

                  <p className="text-slate-400 text-sm mt-1">
                    User: {todo.user?.username ?? "Unbekannt"}
                  </p>

                  <p className="text-slate-500 text-xs mt-1">
                    Erstellt: {new Date(todo.createdAt).toLocaleString("de-DE")}
                  </p>
                </div>

                <span
                  className={`px-3 py-1 text-sm rounded-full font-medium ${
                    todo.completed
                      ? "bg-emerald-500/20 text-emerald-400"
                      : "bg-rose-500/20 text-rose-400"
                  }`}
                >
                  {todo.completed ? "Erledigt" : "Offen"}
                </span>
              </div>
            </div>
          ))}
        </div>

        {todos.length === 0 && (
          <div className="text-center text-slate-500 mt-20">
            Keine Todos vorhanden.
          </div>
        )}
      </div>
    </div>
  );
}
