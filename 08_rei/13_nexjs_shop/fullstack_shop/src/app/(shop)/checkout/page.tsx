import CheckoutClient from "./CheckoutClient";
import { ShoppingBag } from "lucide-react";

export default function CheckoutPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="flex items-center gap-3 mb-8">
          <ShoppingBag className="text-orange-600" size={32} />
          <h1 className="text-3xl font-extrabold text-slate-900">
            Dein Warenkorb
          </h1>
        </div>

        {/* Hier rufen wir die Client-Logik auf */}
        <CheckoutClient />
      </div>
    </div>
  );
}
