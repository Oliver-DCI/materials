import { getProductById } from "@/lib/db/product-service";
import { notFound } from "next/navigation";
import { Coffee, ShieldCheck, Truck, ArrowLeft } from "lucide-react";
import Link from "next/link";
import AddToCartButton from "./AddToCardButton"; // Wir erstellen gleich eine kleine Client-Komponente

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(Number(id)); // Konvertierung falls ID eine Nummer ist

  if (!product) {
    notFound(); // Zeigt die Next.js 404 Seite
  }

  return (
    <div className="bg-white min-h-screen pb-20">
      <div className="container mx-auto px-6 py-8">
        {/* Zurück-Link */}
        <Link
          href="/product"
          className="flex items-center gap-2 text-slate-500 hover:text-orange-600 transition mb-8 w-fit"
        >
          <ArrowLeft size={20} /> Zurück zur Übersicht
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Linke Seite: Bild */}
          <div className="relative aspect-square rounded-3xl overflow-hidden bg-slate-100 shadow-inner">
            <img
              src={product.imgUrl}
              alt={product.name}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>

          {/* Rechte Seite: Infos */}
          <div className="flex flex-col">
            <span className="text-orange-600 font-bold uppercase tracking-widest text-sm mb-2">
              Premium Equipment
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">
              {product.name}
            </h1>

            <div className="flex items-center gap-4 mb-6">
              <span className="text-3xl font-bold text-slate-800">
                {product.price.toFixed(2)} €
              </span>
              <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded">
                Auf Lager
              </span>
            </div>

            <p className="text-slate-600 leading-relaxed mb-8 text-lg">
              {product.description ||
                "Erlebe Kaffeekultur auf einem neuen Level. Dieser Caffee Maker vereint präzise Technik mit zeitlosem Design – perfekt für deine morgendliche Routine in Hamburg."}
            </p>

            {/* Warenkorb Button (Client Komponente) */}
            <AddToCartButton product={product} />

            {/* Trust-Elemente */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12 pt-8 border-t border-slate-100">
              <div className="flex items-center gap-3 text-sm text-slate-500">
                <Truck className="text-orange-500" size={20} />
                <span>2-3 Tage Lieferzeit</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-500">
                <ShieldCheck className="text-orange-500" size={20} />
                <span>2 Jahre Garantie</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-500">
                <Coffee className="text-orange-500" size={20} />
                <span>Barista Qualität</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
