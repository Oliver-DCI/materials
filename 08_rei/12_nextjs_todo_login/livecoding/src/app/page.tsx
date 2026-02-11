import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import Link from "next/link";
import TodoForm from "@/components/TodoForm";
import TodoList from "@/components/TodoList";
import { Sparkles, ArrowRight, ShieldCheck } from "lucide-react";

export default async function HomePage() {
  const session = await getServerSession(authOptions);
  const user = session?.user;

  return (
    <main className="min-h-[calc(100-64px)] flex flex-col items-center justify-center p-4">
      {/* FALLS NICHT EINGELOGGT: Willkommens-Bereich */}
      {!user ? (
        <div className="max-w-2xl text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium animate-pulse">
            <Sparkles size={14} />
            <span>Neu: Jetzt mit Cloud-Synchronisierung</span>
          </div>
          ‚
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
            <div className="flex justify-center mb-2">
              <div className="bg-cyan-500/10 p-2 rounded-lg">
                <ShieldCheck className="text-cyan-500" size={24} />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-slate-500 tracking-tight">
              Willkommen, {user.name}!
            </h1>
            <p className="text-slate-400 text-sm">
              Hier sind deine persönlichen Aufgaben für heute.
            </p>
          </header>

          <section className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
            {/* Dekorativer Hintergrund-Glow */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-cyan-500/10 blur-[80px] rounded-full" />

            <TodoForm />
            <div className="my-8 border-t border-slate-800/50" />
            <TodoList />
          </section>

          <p className="text-center text-slate-500 text-xs">
            Nur du kannst diese Liste sehen. Deine Daten sind verschlüsselt.
          </p>
        </div>
      )}
    </main>
  );
}
