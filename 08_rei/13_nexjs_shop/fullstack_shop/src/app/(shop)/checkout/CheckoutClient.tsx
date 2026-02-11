"use client";

import { useCart } from "@/context/CartContext";
import { Trash2, Plus, Minus, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Product } from "@/lib/types";

export default function CheckoutClient() {
  const { cart, removeFromCart, clearCart } = useCart();

  // Summe berechnen
  const total = cart.reduce(
    (sum: number, item: Product) => sum + item.price,
    0,
  );

  if (cart.length === 0) {
    return (
      <div className="bg-white rounded-3xl p-12 text-center shadow-sm border border-slate-100">
        <div className="text-6xl mb-4">☕</div>
        <h2 className="text-2xl font-bold text-slate-800 mb-2">
          Dein Warenkorb ist leer
        </h2>
        <p className="text-slate-500 mb-8">
          Vielleicht ist es Zeit für einen neuen Caffee Maker?
        </p>
        <Link
          href="/product"
          className="bg-orange-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-orange-700 transition"
        >
          Jetzt Produkte entdecken
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Liste der Produkte */}
      <div className="lg:col-span-2 space-y-4">
        {cart.map((item: Product, index: number) => (
          <div
            key={`${item.id}-${index}`}
            className="bg-white p-4 rounded-2xl flex items-center gap-4 shadow-sm border border-slate-50"
          >
            <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0">
              <img
                src={item.imgUrl}
                alt={item.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grow">
              <h3 className="font-bold text-slate-800">{item.name}</h3>
              <p className="text-orange-600 font-medium">
                {item.price.toFixed(2)} €
              </p>
            </div>

            <button
              onClick={() => removeFromCart(item.id)}
              className="p-2 text-slate-400 hover:text-red-500 transition"
            >
              <Trash2 size={20} />
            </button>
          </div>
        ))}

        <button
          onClick={clearCart}
          className="text-sm text-slate-400 hover:text-slate-600 underline px-2"
        >
          Warenkorb leeren
        </button>
      </div>

      {/* Zusammenfassung */}
      <div className="bg-white p-8 rounded-3xl shadow-md border border-slate-100 h-fit sticky top-24">
        <h2 className="text-xl font-bold mb-6 text-slate-900">
          Zusammenfassung
        </h2>

        <div className="space-y-4 mb-6">
          <div className="flex justify-between text-slate-500">
            <span>Zwischensumme</span>
            <span>{total.toFixed(2)} €</span>
          </div>
          <div className="flex justify-between text-slate-500">
            <span>Versand</span>
            <span className="text-green-600 font-medium">Kostenlos</span>
          </div>
          <div className="border-t pt-4 flex justify-between text-lg font-bold text-slate-900">
            <span>Gesamtbetrag</span>
            <span>{total.toFixed(2)} €</span>
          </div>
        </div>

        <button className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-orange-600 transition shadow-lg">
          Zur Kasse gehen <ArrowRight size={20} />
        </button>

        <p className="text-center text-xs text-slate-400 mt-4">
          Inkl. gesetzlicher MwSt.
        </p>
      </div>
    </div>
  );
}
