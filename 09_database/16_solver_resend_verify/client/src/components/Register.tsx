import { useState } from "react";
import { api } from "../services/api";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const Register = () => {
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);

    const userEmail = data.email as string;
    try {
      // Schickt Name, Email, Passwort ans Backend
      await api.post("/register", data);

      setMsg("Bitte prüfe deine E-Mails zur Verifizierung!");
      // 3. Weiterleitung zur Verify-Seite
      // Wir übergeben die Email im "state", damit der User sie dort nicht nochmal tippen muss
      setTimeout(() => {
        navigate("/verify", { state: { email: userEmail } });
      }, 1500);
    } catch (err: any) {
      const mgs = err.response.date.error || "Fehler bei der Registrierung.";
      setMsg(mgs);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center ">
      <div className="w-full max-w-xs mx-auto mt-20 font-sans p-10 border border-slate-300 rounded-xl">
        <h2 className="text-xl font-bold mb-4">Registrieren</h2>
        {msg && <p className="mb-4 text-blue-600 text-sm">{msg}</p>}

        <form onSubmit={handleSubmit} className="flex flex-col gap-2">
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
};

export default Register;
