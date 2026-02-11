import Hero from "@/components/shop/Hero";
import { products } from "@/lib/db/product-service";
import ProductCard from "@/components/shop/ProductCard";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Product } from "@/lib/types";

export default function ShopHomePage() {
  // Wir zeigen nur die ersten 3 oder 4 Produkte als "Highlights" auf der Startseite
  const allProducts: Product[] = products.slice(0, 4);

  return (
    <div className="pb-20">
      {/* ### Großer Caffee-Maker Hero */}
      <Hero />

      {/* ### Bestseller Sektion */}
      <section className="container mx-auto px-6 mt-20">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold text-slate-800">
              Unsere Bestseller
            </h2>
            <p className="text-slate-500">
              Von Baristas empfohlen, für dich ausgewählt.
            </p>
          </div>
          <Link
            href="/product"
            className="text-orange-600 font-bold flex items-center gap-2 hover:underline"
          >
            Alle Produkte <ArrowRight size={18} />
          </Link>
        </div>

        {/* ### Produkt Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {allProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* ### Info Sektion */}
      <section className="bg-slate-700 text-white mt-20 py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-6">Warum CaffeeMaker?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="flex items-center justify-center gap-2 group">
              <span className="text-emerald-500 font-bold text-xl drop-shadow-[0_0_8px_rgba(16,185,129,0.6)]">
                ✓
              </span>
              <p className="text-emerald-50 font-medium tracking-wide group-hover:text-white transition-colors">
                Blitzversand aus Hamburg
              </p>
            </div>

            <div className="flex items-center justify-center gap-2 group">
              <span className="text-emerald-500 font-bold text-xl drop-shadow-[0_0_8px_rgba(16,185,129,0.6)]">
                ✓
              </span>
              <p className="text-emerald-50 font-medium tracking-wide group-hover:text-white transition-colors">
                100% nachhaltiges Zubehör
              </p>
            </div>

            <div className="flex items-center justify-center gap-2 group">
              <span className="text-emerald-500 font-bold text-xl drop-shadow-[0_0_8px_rgba(16,185,129,0.6)]">
                ✓
              </span>
              <p className="text-emerald-50 font-medium tracking-wide group-hover:text-white transition-colors">
                Käuferschutz & Beratung
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
