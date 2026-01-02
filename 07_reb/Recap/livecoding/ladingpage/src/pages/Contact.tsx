//import React from "react";

const Contact = () => {
  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-semibold mb-4">Kontakt</h1>
      <p className="text-gray-700 mb-6">
        Schreibe uns eine Nachricht oder buche direkt eine Beratung.
      </p>
      <form className="space-y-4">
        <input className="w-full p-3 border rounded" placeholder="Name" />
        <input className="w-full p-3 border rounded" placeholder="E-Mail" />
        <textarea
          className="w-full p-3 border rounded"
          rows={4}
          placeholder="Nachricht"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-rose-700 text-white rounded"
        >
          Absenden
        </button>
      </form>
    </div>
  );
};

export default Contact;
