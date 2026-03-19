//import React from 'react'

import { useState } from "react";
import { api } from "../services/api";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");

  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    // Leere Set setzen
    setSuccessMsg("");
    setError("");
    try {
      await api.post("/auth/register", {
        username: username,
        email: email,
        password: password,
      });
      // ## Rückmeldung
      setSuccessMsg("Registrierung Erfolreich");

      // ## Hier werden alle SEt.   auf "" gesetzt
      setEmail("");
      setPassword("");
      setUsername("");

      // ## Wir leiten hier auf login-Router
      navigate("/login");
    } catch (err: any) {
      const msg = setError(err.response?.data?.err || "Registration failed");
      console.log(msg);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4">
      {/* Die Card-Box */}
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-md border border-gray-100">
        <h3 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Register
        </h3>
        {/* 3. Fehlermeldung im UI anzeigen */}
        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        {successMsg && (
          <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded"></div>
        )}
        <form onSubmit={handleRegister} className="space-y-5">
          {/* Username-Feld */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Username:
            </label>
            <input
              onChange={(e) => setUsername(e.target.value)}
              type="text"
              value={username}
              placeholder="Jhonny"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
            />
          </div>
          {/* Email-Feld */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email:
            </label>
            <input
              value={email}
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
              value={password}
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
            Hast du bereits einen Account?{" "}
            <Link
              to="/login"
              className="text-blue-600 font-semibold hover:opacity-80"
            >
              Jetzt einloggen
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
