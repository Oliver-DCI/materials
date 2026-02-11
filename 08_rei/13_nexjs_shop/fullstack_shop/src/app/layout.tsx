import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext"; // Pfad zu deinem Context

export const metadata: Metadata = {
  title: "CaffeeMaker | Premium Kaffee & Zubehör",
  description:
    "Entdecke die Welt des Kaffees in Hamburg. Hochwertiges Barista-Equipment und frische Bohnen.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <body className="antialiased bg-white text-slate-900">
        {/* Der CartProvider umschließt alles, damit der Warenkorb-State überall verfügbar ist */}
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
