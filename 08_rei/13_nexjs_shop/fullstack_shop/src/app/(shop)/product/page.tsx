import { products } from "@/lib/db/product-service";
import ProductCard from "@/components/shop/ProductCard";
import { Coffee } from "lucide-react";
import Link from "next/link";

export default function ProduktePage() {
  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="container mx-auto px-6">
        {/* Header der Seite */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="flex items-center gap-2 text-orange-600 mb-2">
              <Coffee size={20} />
              <span className="font-bold uppercase tracking-wider text-sm">
                Unser Sortiment
              </span>
            </div>
            <h1 className="text-4xl font-extrabold text-slate-900">
              Alles für dein{" "}
              <span className="text-orange-600">Barista-Herz</span>
            </h1>
          </div>
          <p className="text-slate-500 max-w-md">
            Von der High-End Siebträgermaschine bis zu frisch gerösteten Bohnen
            aus Hamburg – entdecke unsere Auswahl.
          </p>
        </div>

        {/* Trennlinie */}
        <hr className="border-slate-200 mb-12" />

        {/* Das Produkt-Grid */}
        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 items-stretch">
            {products.map((product) => (
              <Link key={product.id} href={`/product/${product.id}`}>
                <ProductCard product={product} />
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-white rounded-3xl shadow-sm border border-dashed">
            <p className="text-slate-400 text-lg">
              Aktuell sind keine Produkte gelistet.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
