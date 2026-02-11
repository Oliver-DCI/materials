"use client";

import { useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { inputStyle } from "@/lib/styles/styles";
import {
  Mail,
  Lock,
  LogIn,
  ArrowRight,
  Loader2,
  AlertCircle,
} from "lucide-react";


export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsPending(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email");
    const password = formData.get("password");

    // ### NextAuth signIn aufrufen
    const res = await signIn("credentials", {
      email,
      password,
      redirect: false, // Wir redirecten manuell für bessere UX
    });

    if (res?.error) {
      setError("Ungültige Email oder Passwort");
      setIsPending(false);
    } else {
      // Erfolg: Seite hart refreshen und zur Todo-App leiten
      router.push("/");
      router.refresh();
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-4 flex-col gap-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-slate-600 tracking-tight">
          Willkommen zurück
        </h1>
        <p className="text-slate-500 text-sm">
          Bitte logge dich in deinen Account ein
        </p>
      </div>

      <div className="w-full max-w-md bg-slate-900/80 backdrop-blur-xl border border-slate-800 shadow-2xl p-8 rounded-2xl">
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* ### FEHLERMELDUNG */}
          {error && (
            <div className="bg-red-500/10 border border-red-500/50 p-3 rounded-xl text-red-400 text-sm flex items-center gap-2">
              <AlertCircle size={18} />
              {error}
            </div>
          )}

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

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isPending}
            className="mt-2 flex items-center justify-center gap-2 w-full rounded-xl bg-cyan-600 p-3 font-semibold text-white hover:bg-cyan-700 active:scale-[0.98] transition-all shadow-lg shadow-cyan-900/20 disabled:bg-slate-700"
          >
            {isPending ? (
              <Loader2 size={20} className="animate-spin" />
            ) : (
              <>
                <LogIn size={20} />
                Einloggen
              </>
            )}
          </button>

          {/* Footer Link */}
          <div className="mt-4 pt-6 border-t border-slate-800 text-center">
            <p className="text-slate-300 text-sm">
              Noch keinen Account?{" "}
              <Link
                href="/register"
                className="text-cyan-400 hover:text-cyan-300 font-medium inline-flex items-center gap-1 group transition-colors"
              >
                Jetzt registrieren
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </p>
          </div>
        </form>
      </div>
    </main>
  );
}
