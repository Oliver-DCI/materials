"use client";

import { Product } from "@/lib/types";
import { useCart } from "@/context/CartContext";
import { ShoppingCart, Euro } from "lucide-react";
import Image from "next/image";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-slate-100 hover:shadow-xl transition-shadow group">
      {/* Bild-Container */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={product.imgUrl}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1 font-bold text-slate-800 shadow-sm">
          {product.price.toFixed(2)} <Euro size={14} />
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-slate-800 mb-2">
          {product.name}
        </h3>
        <p className="text-slate-500 text-sm mb-6 line-clamp-2">
          {product.description ||
            "Hochwertiges Barista-Zubehör für den perfekten Kaffeegenuss zu Hause."}
        </p>

        <button
          onClick={() => addToCart(product)}
          className="w-full bg-slate-800 hover:bg-orange-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors"
        >
          <ShoppingCart size={18} />
          In den Warenkorb
        </button>
      </div>
    </div>
  );
}
