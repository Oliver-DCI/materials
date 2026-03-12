import TodoForm from "@/components/TodoForm";
import TodoList from "@/components/TodoList";
import { Sparkles, ArrowRight, ShieldCheck } from "lucide-react";
import { auth } from "./api/auth/[...nextauth]/route";
import Link from "next/link";
import { Todo } from "@/types/todo"; // Importiere deinen Typ
import { getAllTodos } from "@/services/todo";

export default async function Home() {
  const session = await auth();
  console.log(session?.user?.username);
  const user = session?.user; // Das ist deine "Weiche"
  console.log("########", user);

  let todos: Todo[] = [];
  if (user) {
    todos = await getAllTodos(Number(user.id));
  }

  return (
    <main className="min-h-[calc(100-64px)] flex flex-col items-center justify-center p-4">
      {/* FALLS NICHT EINGELOGGT: Willkommens-Bereich */}
      {!user ? (
        <div className="max-w-2xl text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium animate-pulse">
            <Sparkles size={14} />
            <span>Neu: Jetzt mit Cloud-Synchronisierung</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-400 tracking-tight">
            Meistere deinen Tag mit{" "}
            <span className="text-cyan-500">MyTools</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-lg mx-auto">
            Erstelle persönliche Todo-Listen, plane Projekte und behalte den
            Überblick – sicher und nur für dich zugänglich.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link
              href="/register"
              className="px-8 py-3 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2 group"
            >
              Kostenlos starten
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
            <Link
              href="/login"
              className="px-8 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold transition-all border border-slate-700"
            >
              Einloggen
            </Link>
          </div>
        </div>
      ) : (
        /* FALLS EINGELOGGT: Die Todo-App */
        <div className="w-full max-w-xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <header className="text-center space-y-2">
            {/* NEU: Admin Panel Weiche */}
            {user.role === "admin" && (
              <div className="flex justify-center mb-6">
                <Link
                  href="/admin/todos"
                  className="px-4 py-2 bg-amber-500/10 border border-amber-500/20 text-amber-500 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-amber-500/20 transition-all flex items-center gap-2 shadow-[0_0_15px_rgba(245,158,11,0.1)]"
                >
                  <ShieldCheck size={14} />
                  Admin Dashboard
                </Link>
              </div>
            )}

            <div className="flex justify-center mb-2">
              <div className="bg-cyan-500/10 p-2 rounded-lg">
                <ShieldCheck className="text-cyan-500" size={24} />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-slate-500 tracking-tight">
              Willkommen, {user.username}!
            </h1>
            <p className="text-slate-400 text-sm">
              Hier sind deine persönlichen Aufgaben für heute.
            </p>
          </header>

          <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
            {/* Der Container nutzt max-w-4xl für etwas mehr Luft, bleibt aber durch mx-auto zentriert */}

            <section className="group bg-slate-900/40 backdrop-blur-2xl border border-slate-800/60 rounded-4xl sm:rounded-[3rem] p-6 sm:p-10 shadow-2xl relative overflow-hidden transition-all duration-500 hover:border-cyan-500/20">
              {/* Verbesserter Hintergrund-Glow: Jetzt zwei Ebenen für mehr Tiefe */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-cyan-500/10 blur-[80px] rounded-full pointer-events-none group-hover:bg-cyan-500/15 transition-colors duration-700" />
              <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-blue-500/5 blur-[80px] rounded-full pointer-events-none" />

              {/* Formular Bereich: Mit leichtem Fade-In-Effekt-Container */}
              <div className="relative z-10 w-full animate-in fade-in slide-in-from-top-4 duration-700">
                <TodoForm />
              </div>

              {/* Trennlinie: Jetzt mit einem subtilen Verlauf statt einer harten Linie */}
              <div className="relative my-8 md:my-12">
                <div
                  className="absolute inset-0 flex items-center"
                  aria-hidden="true"
                >
                  <div className="w-full border-t border-slate-800/50"></div>
                </div>
              </div>

              {/* Listen Bereich: 'w-full' und 'max-w' Kombination verhindert Layout-Shifts auf Mobile */}
              <div className="relative z-10 w-full overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
                <TodoList todos={todos} />
              </div>
            </section>
          </div>

          <p className="text-center text-slate-500 text-xs">
            {user.role === "admin"
              ? "Du bist als Administrator eingeloggt."
              : "Nur du kannst diese Liste sehen. Deine Daten sind verschlüsselt."}
          </p>
        </div>
      )}
    </main>
  );
}
