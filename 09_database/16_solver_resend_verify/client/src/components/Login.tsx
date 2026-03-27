import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { api } from "../services/api";

const Login = () => {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [unverified, setUnverified] = useState(false);
  const [currentEmail, setCurrentEmail] = useState(""); // Merken für den Resend-Button

  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setUnverified(false);

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);
    setCurrentEmail(data?.email?.toString() || "");

    try {
      // #######################################
      await api.post("/login", data);

      // ## Weiterleitung zur profile-Page  nach Erfolg
      navigate("/profile");
    } catch (err: any) {
      const status = err.response?.status;
      const msg =
        err.response?.data.error ||
        err.response.data.message ||
        "Login fehlgeschlagen !";
      //setError(err.response?.data?.message || "Login fehlgeschlagen.");
      if (msg.toLowerCase().includes("verifiziert") || status === 403) {
        setUnverified(true);
        setError(
          "Deine Email ist noch nicht verifiziert, bestätige erst deine E-Mail.",
        );
      } else {
        setError(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  // #######################################
  // ## Resend Endspoint wird abgerufen
  const handleResendAndRedirect = async () => {
    if (!currentEmail) {
      setError("E-Mail Adresse konnte nicht ermittelt werden.");
      return;
    }

    try {
      setLoading(true);
      await api.post("/resend_verify", { email: currentEmail });
      navigate("/verify", { state: { email: currentEmail } });
    } catch (err: any) {
      const msg =
        err.response.data.error || "Fehler beim Senden des neuen Codes.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };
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

        <form onSubmit={handleLogin} className="flex flex-col gap-3">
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

        {!unverified && (
          <p className="mt-6 text-center text-xs text-slate-400">
            Noch kein Konto?{" "}
            <Link
              to="/register"
              className="text-blue-600 font-bold hover:underline"
            >
              Registrieren
            </Link>
          </p>
        )}
        {unverified && (
          <div className="mt-6 p-4 border-l-4 border-orange-500 bg-orange-50 rounded shadow-sm">
            <p className="text-sm text-orange-700 mb-3 font-medium">
              Account noch nicht aktiviert?
            </p>
            <button
              onClick={handleResendAndRedirect}
              className="text-sm font-semibold text-orange-800 hover:text-orange-900 underline focus:outline-none"
            >
              Neuen Code senden lassen 
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;
