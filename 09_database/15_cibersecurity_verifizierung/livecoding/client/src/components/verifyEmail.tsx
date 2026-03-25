import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { api } from "../services/api";

function VerifyEmail() {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Email aus dem State holen
  const email = location.state?.email || "";

  useEffect(() => {
    if (!email) {
      console.log("Es wurde keine Email gefunden");
      navigate("/register");
    }
  }, [email, navigate]);

  // localhost:3500/api/auth/verify
  const handleVerify = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email) {
      setError("Es wurde keine Email gefunden");
      return;
    }
    setError("");
    setLoading(true);

    try {
      // ### Fetchen
      const response = await api.post("/verify", {
        code: code,
        email: email,
      });

      alert(response?.data?.message || "Die Email wurde verifiziert, Cool!");
      navigate("/login");
    } catch (err: any) {
      setError(err.response?.data?.message);
    } finally {
      setLoading(false);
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
          inputMode="numeric"
          placeholder="000000"
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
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
          disabled={code.length < 6 || loading}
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
        <button
          onClick={() => navigate("/register")}
          className="text-xs text-slate-400 hover:text-blue-600 transition-colors"
        >
          Falsche E-Mail? Zurück zur Registrierung
        </button>
      </div>
    </div>
  );
}

export default VerifyEmail;
