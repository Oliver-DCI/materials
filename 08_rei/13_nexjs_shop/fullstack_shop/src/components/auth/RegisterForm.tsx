"use client";

import { User, Mail, Lock, UserPlus } from "lucide-react";
import Link from "next/link";
import { useActionState } from "react";
import { registerAction } from "@/actions/auth-actions"; // Pfad anpassen

export default function RegisterForm() {
  // ### New Hook
  // ## sehr wichtig für Formulare
  // ###useActionState verwaltet den Error-Status der Server Action
  const [state, formAction, isPending] = useActionState(registerAction, null);

  return (
    <div className="w-full max-w-md mx-auto bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
      <div className="text-center mb-8">
        <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <UserPlus className="text-orange-600 w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-slate-800">Konto erstellen</h2>
        <p className="text-slate-500 text-sm">
          Werde Teil der Caffee-Community
        </p>
      </div>

      <form action={formAction} className="space-y-5">
        {/* Name Input */}
        <div className="relative">
          <User className="absolute left-3 top-3 text-slate-400 w-5 h-5" />
          <input
            name="name"
            type="text"
            placeholder="Dein Name"
            required
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-slate-800"
          />
        </div>

        {/* Email Input */}
        <div className="relative">
          <Mail className="absolute left-3 top-3 text-slate-400 w-5 h-5" />
          <input
            name="email"
            type="email"
            placeholder="Email Adresse"
            required
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-slate-800"
          />
        </div>

        {/* Password Input */}
        <div className="relative">
          <Lock className="absolute left-3 top-3 text-slate-400 w-5 h-5" />
          <input
            name="password"
            type="password"
            placeholder="Passwort"
            required
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-slate-800"
          />
        </div>

        {state?.error && (
          <p className="text-red-500 text-sm bg-red-50 p-2 rounded border border-red-100">
            {state.error}
          </p>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-2 rounded-lg transition-colors disabled:bg-slate-400"
        >
          {isPending ? "Lädt..." : "Registrieren"}
        </button>
      </form>

      <p className="text-center mt-6 text-sm text-slate-600">
        Bereits ein Konto?{" "}
        <Link
          href="/login"
          className="text-orange-600 font-bold hover:underline"
        >
          Hier einloggen
        </Link>
      </p>
    </div>
  );
}
