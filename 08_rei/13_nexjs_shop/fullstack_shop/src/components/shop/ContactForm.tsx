"use client";

import { useState, FormEvent } from "react";
import { HiOutlineUser, HiOutlineMail } from "react-icons/hi";
import { IoSendSharp } from "react-icons/io5";
import { GiCoffeeBeans } from "react-icons/gi"; // Passender zum Kaffee-Thema

export default function ContactForm() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Hier käme später deine API-Logik hin
    console.log("Anfrage von:", name, email, message);

    setIsSent(true);
    // Nach 3 Sekunden die Erfolgsmeldung ausblenden
    setTimeout(() => setIsSent(false), 3000);
  };

  return (
    <div className="container mx-auto py-12 px-4 max-w-2xl">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-extrabold text-slate-800">
          Sag <span className="text-orange-600">Hallo!</span>
        </h1>
        <p className="text-gray-600 mt-2 italic">
          Hast du Fragen zu unseren Bohnen oder Maschinen? Wir freuen uns auf
          deine Nachricht.
        </p>
      </div>

      <form
        className="space-y-6 bg-white p-8 rounded-3xl shadow-xl border border-gray-100 relative overflow-hidden"
        onSubmit={handleSubmit}
      >
        {/* Name */}
        <div className="relative">
          <label className="block text-sm font-semibold text-gray-700 mb-1 ml-1">
            Dein Name
          </label>
          <div className="relative flex items-center">
            <HiOutlineUser className="absolute ml-3 text-gray-400" size={20} />
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="z.B. Max Mustermann"
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none transition bg-slate-50 focus:bg-white"
            />
          </div>
        </div>

        {/* Email */}
        <div className="relative">
          <label className="block text-sm font-semibold text-gray-700 mb-1 ml-1">
            Email Adresse
          </label>
          <div className="relative flex items-center">
            <HiOutlineMail className="absolute ml-3 text-gray-400" size={20} />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="deine@mail.com"
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none transition bg-slate-50 focus:bg-white"
            />
          </div>
        </div>

        {/* Nachricht */}
        <div className="relative">
          <label className="block text-sm font-semibold text-gray-700 mb-1 ml-1">
            Deine Nachricht
          </label>
          <div className="relative flex">
            <GiCoffeeBeans
              className="absolute ml-3 mt-3 text-gray-400"
              size={20}
            />
            <textarea
              rows={5}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              maxLength={300}
              placeholder="Wie können wir dir helfen? (z.B. Mahlgrad-Beratung...)"
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none transition resize-none bg-slate-50 focus:bg-white"
            />
          </div>
          <p className="text-right text-[10px] text-gray-400 mt-1">
            {message.length}/300 Zeichen
          </p>
        </div>

        {/* Button */}
        <button
          className={`w-full font-bold py-4 rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all active:scale-95 ${
            isSent
              ? "bg-green-600 text-white cursor-default"
              : "bg-slate-900 hover:bg-orange-600 text-white"
          }`}
          type="submit"
          disabled={isSent}
        >
          {isSent ? (
            "Nachricht verschickt!"
          ) : (
            <>
              <IoSendSharp size={18} />
              Anfrage absenden
            </>
          )}
        </button>
      </form>
    </div>
  );
}
