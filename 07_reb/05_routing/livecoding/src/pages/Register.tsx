import React, { type FormEvent } from "react";

const Register = () => {
  const handleSubmitRegister = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };
  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-xl pt-10">
      <h2 className="text-2xl font-semibold mb-4">Registrieren</h2>
      <form className="space-y-4" onSubmit={handleSubmitRegister}>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Vorname
          </label>
          <input className="mt-1 w-full rounded border px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            E-Mail
          </label>
          <input
            type="email"
            className="mt-1 w-full rounded border px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Passwort
          </label>
          <input
            type="password"
            className="mt-1 w-full rounded border px-3 py-2"
          />
        </div>
        <button className="w-full bg-blue-700 text-white py-2 rounded-md">
          Registrieren
        </button>
      </form>
    </div>
  );
};

export default Register;
