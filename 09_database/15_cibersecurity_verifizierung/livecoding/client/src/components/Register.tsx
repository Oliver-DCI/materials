import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

export default function Register() {
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  return (
    <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center ">
      <div className="w-full max-w-xs mx-auto mt-20 font-sans p-10 border border-slate-300 rounded-xl">
        <h2 className="text-xl font-bold mb-4">Registrieren</h2>
        {message && <p className="mb-4 text-blue-600 text-sm">{message}</p>}

        <form className="flex flex-col gap-2">
          <input
            name="username"
            type="text"
            placeholder="name"
            className="w-full p-3 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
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
          <button className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
            Konto erstellen
          </button>
          <p className="mt-6 text-center text-xs text-slate-400">
            Bereits registriert ?{" "}
            <Link
              to="/loginr"
              className="text-blue-600 font-bold hover:underline"
            >
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
