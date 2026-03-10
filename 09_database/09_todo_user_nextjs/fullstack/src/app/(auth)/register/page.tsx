"use client";
import Link from "next/link";
import { RegisterUser } from "@/actions/authActions"; // Pfad ggf. anpassen
import { Mail, Lock, User, UserPlus, ArrowLeft, Loader2 } from "lucide-react";
import { useActionState } from "react";

export default function RegisterPage() {
  // state enthält jetzt { error: "..." } oder { success: true }
  const [state, formAction, isPending] = useActionState(RegisterUser, null);

  const inputStyle =
    "w-full rounded-xl border border-slate-700 bg-blue-100 p-3 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all disabled:opacity-50";

  return (
    <main className="min-h-screen flex items-center justify-center  p-4 flex-col gap-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-slate-600 tracking-tight">
          Konto erstellen
        </h1>
        <p className="text-slate-400 text-sm">
          Werde Teil unserer Community und starte durch
        </p>
      </div>

      <div className=" w-full max-w-md bg-slate-900/80 backdrop-blur-xl border border-slate-800 shadow-2xl p-8 rounded-2xl">
        <form action={formAction} className="flex flex-col gap-5">
          {/* FEHLERMELDUNG ANZEIGEN */}
          {state?.error && (
            <div className="bg-red-500/10 border border-red-500/50 p-3 rounded-xl text-red-400 text-sm text-center">
              {state.error}
            </div>
          )}

          {/* Username Feld */}
          <div className="space-y-2">
            <label
              htmlFor="username"
              className="text-sm font-medium text-slate-400 flex items-center gap-2"
            >
              <User size={16} className="text-cyan-400" />
              Nutzername
            </label>
            <input
              id="username"
              name="username"
              placeholder="Dein Name"
              type="text"
              required
              disabled={isPending}
              className={inputStyle}
            />
          </div>

          {/* Email Feld */}
          <div className="space-y-2">
            <label
              htmlFor="email"
              className="text-sm font-medium text-slate-300 flex items-center gap-2"
            >
              <Mail size={16} className="text-cyan-400" />
              Email Adresse
            </label>
            <input
              id="email"
              name="email"
              placeholder="beispiel@mail.de"
              type="email"
              required
              disabled={isPending}
              className={inputStyle}
            />
          </div>

          {/* Passwort Feld */}
          <div className="space-y-2">
            <label
              htmlFor="password"
              className="text-sm font-medium text-slate-300 flex items-center gap-2"
            >
              <Lock size={16} className="text-cyan-400" />
              Passwort
            </label>
            <input
              id="password"
              name="password"
              placeholder="••••••••"
              type="password"
              required
              disabled={isPending}
              className={inputStyle}
            />
          </div>

          {/* Submit Button mit Ladezustand */}
          <button
            type="submit"
            disabled={isPending}
            className="mt-2 flex items-center justify-center gap-2 w-full rounded-xl bg-cyan-600 p-3 font-semibold text-white hover:bg-cyan-700 active:scale-[0.98] transition-all shadow-lg shadow-cyan-900/20 disabled:bg-slate-700 disabled:cursor-not-allowed"
          >
            {isPending ? (
              <Loader2 size={20} className="animate-spin" />
            ) : (
              <>
                <UserPlus size={20} />
                Registrieren
              </>
            )}
          </button>

          {/* Footer Link */}
          <div className="mt-4 pt-6 border-t border-slate-800 text-center">
            <p className="text-slate-400 text-sm">
              Bereits ein Konto?{" "}
              <Link
                href="/login"
                className="text-cyan-400 hover:text-cyan-300 font-medium inline-flex items-center gap-1 group transition-colors"
              >
                <ArrowLeft
                  size={14}
                  className="group-hover:-translate-x-1 transition-transform"
                />
                Zum Login
              </Link>
            </p>
          </div>
        </form>
      </div>
    </main>
  );
}
