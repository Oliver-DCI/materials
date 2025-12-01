import React, { type FormEvent } from "react";
import { Link } from "react-router-dom";

const Login = () => {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-xl pt-10 pt-10">
      <h2 className="text-2xl font-semibold mb-4">Login</h2>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            E-Mail
          </label>
          <input
            type="email"
            className="mt-1 w-full rounded border px-3 py-2"
            placeholder="max@example.com"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Passwort
          </label>
          <input
            type="password"
            className="mt-1 w-full rounded border px-3 py-2"
            placeholder="••••••••"
          />
        </div>
        <button className="w-full bg-blue-700 text-white py-2 rounded-md">
          Einloggen
        </button>
        <p className="text-sm text-gray-500">
          Noch kein Konto?
          <Link to="/register" className="text-blue-700 hover: underline">
            Jetz Registrieren
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
