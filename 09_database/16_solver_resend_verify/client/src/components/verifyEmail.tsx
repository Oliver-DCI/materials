import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { api } from "../services/api";

function VerifyEmail() {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  // Email aus dem State holen
  const email = location.state?.email || "";

  // Sicherheit: Wenn keine Email da ist (z.B. Refresh), zurück zum Register
  useEffect(() => {
    if (!email) {
      console.warn("Keine Email im State gefunden, leite um...");
      navigate("/register");
    }
  }, [email, navigate]);

  const handleVerify = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email) {
      setError("E-Mail-Adresse fehlt. Bitte registriere dich erneut.");
      return;
    }

    setError("");
    setMsg("");
    setLoading(true);
    try {
      // ## Pfad ist korrekt, da baseURL auf /api/auth endet
      const response = await api.post("/verify", {
        email: email,
        code: code,
      });

      setMsg(response.data.message || "Erforlreich verifiziert");

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (err: any) {
      // Fehlermeldung vom Backend (z.B. "Code ungültig")
      const errMsg =
        err.response?.data?.error || "Code falsch oder abgelaufen.";
      setError(errMsg);
    } finally {
      setLoading(false);
    }
  };

  //############ resend
  const handleResendCode = async () => {
    setResendLoading(true);
    setError("");
    setMsg("");
    try {
      const response = await api.post("/resend_verify", { email });

      setMsg(response.data.message || "Ein nuer Code wurde gesendet");
    } catch (err: any) {
      const errMsg =
        err.response.data?.error || "Fehler beiem Senden des Codes";
      setError(errMsg);
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-6 bg-white rounded-xl shadow-md border border-slate-200">
      <h2 className="text-2xl font-bold mb-4 text-slate-800 text-center">
        Code bestätigen
      </h2>
      <p className="text-sm text-gray-600 mb-6 text-center">
        Bitte gib den 6-stelligen Code ein, den wir an <br />
        <span className="font-semibold text-slate-900 block mt-1">
          {email || "unbekannte E-Mail"}
        </span>{" "}
        gesendet haben.
      </p>

      <form onSubmit={handleVerify}>
        <input
          type="text"
          inputMode="numeric" // Öffnet am Handy den Ziffernblock
          placeholder="000000"
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} // Nur Zahlen erlauben
          className="w-full p-3 border border-gray-300 rounded-lg mb-4 text-center text-3xl font-mono tracking-[0.5em] focus:ring-2 focus:ring-green-500 outline-none transition-all"
          maxLength={6}
          required
        />

        {error && (
          <div className="bg-red-50 text-red-600 p-2 rounded mb-4 text-sm text-center border border-red-100 italic">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading || code.length < 6}
          className={`w-full py-3 rounded-lg font-semibold transition-all shadow-sm ${
            code.length === 6 && !loading
              ? "bg-green-600 text-white hover:bg-green-700"
              : "bg-slate-200 text-slate-400 cursor-not-allowed"
          }`}
        >
          {loading ? "Wird geprüft..." : "Account aktivieren"}
        </button>
      </form>

      <div className="mt-6 text-center">
        <p className="text-sm text-gray-500 mb-2">
          Keinen Code erhalten oder Code abgelaufen?
        </p>
        <button
          onClick={handleResendCode}
          disabled={resendLoading}
          className="text-xs text-slate-400 hover:text-blue-600 transition-colors"
        >
          {resendLoading ? "sende neuen Code" : "code erneut senden"}
        </button>
      </div>
    </div>
  );
}

export default VerifyEmail;
