import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
const Login = () => {
  const { login, token, role } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    if (role && token)
      if (role === "admin") navigate("/admin");
      else if (role === "user") navigate("/todo");
  }, [role, token, navigate]);

  // ## Dies barauchen wir für den Formular
  const handleLogin = async (e: React.FormEvent) => {
    setError("");
    setSuccessMsg("");
    e.preventDefault();
    try {
      await login(email, password);
      setEmail("");
      setPassword("");
    } catch (err: any) {
      const msg = setError(err.response?.data?.err || "Login failed");
      console.log(msg);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4">
      {/* Die Card-Box */}
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-md border border-gray-100">
        <h3 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Login
        </h3>
        {/* 3. Fehlermeldung im UI anzeigen */}
        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        {successMsg && (
          <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded">
            {successMsg}
          </div>
        )}
        <form onSubmit={handleLogin} className="space-y-5">
          {/* Email-Feld */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email:
            </label>
            <input
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="name@beispiel.de"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
            />
          </div>

          {/* Passwort-Feld */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Passwort:
            </label>
            <input
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="••••••••"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
            />
          </div>

          {/* Login Button */}
          <div className="pt-2">
            <button
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition-colors duration-200 cursor-pointer"
              type="submit"
            >
              Einloggen
            </button>
          </div>
        </form>
        <div className="mt-4 text-center">
          <p className="text-sm text-gray-500">
            Noch keinen Account?{" "}
            <Link
              to="/register"
              className="text-blue-600 font-semibold hover:opacity-80"
            >
              Jetzt registrieren
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
