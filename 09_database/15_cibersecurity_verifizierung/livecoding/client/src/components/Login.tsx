import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh]">
      <div className="w-full max-w-sm bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
        <h2 className="text-2xl font-black text-slate-800 mb-2">Willkommen</h2>
        <p className="text-slate-500 text-sm mb-6">Bitte melde dich an.</p>

        {error && (
          <div className="bg-red-50 text-red-500 text-xs p-3 rounded-xl mb-4">
            {error}
          </div>
        )}

        <form className="flex flex-col gap-3">
          <input
            name="email"
            type="email"
            placeholder="E-Mail"
            className="w-full p-3 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Passwort"
            className="w-full p-3 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
            required
          />

          <button
            disabled={loading}
            className="mt-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-2xl transition-all active:scale-95 disabled:opacity-50"
          >
            {loading ? "Wird geprüft..." : "Anmelden"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-slate-400">
          Noch kein Konto?{" "}
          <Link
            to="/register"
            className="text-blue-600 font-bold hover:underline"
          >
            Registrieren
          </Link>
        </p>
      </div>
    </div>
  );
}
