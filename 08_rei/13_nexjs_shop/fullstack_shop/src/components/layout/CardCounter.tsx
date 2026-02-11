"use client";
import { useCart } from "@/context/CartContext";

export default function CartCounter() {
  const { cart } = useCart();

  // ### Falls der Warenkorb leer ist, zeigen wir eine 0
  const count = cart?.length || 0;
  return (
    <span className="bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
      {count}
    </span>
  );
}
