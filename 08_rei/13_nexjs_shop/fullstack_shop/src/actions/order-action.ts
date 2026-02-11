"use server";

import { getSession } from "@/lib/auth-utils";
import { redirect } from "next/navigation";

// Definiere einen Typ für deine Warenkorb-Items für bessere Sicherheit
type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
};

export async function createOrder(cartItems: CartItem[]) {
  const session = await getSession();

  // 1. Sicherheits-Check: Authentifizierung
  if (!session) {
    // Falls keine Session existiert, leiten wir zum Login um
    redirect("/login?error=auth_required");
  }

  try {
    // FEHLERBEHEBUNG: Nutze session.id statt session.sub,
    // da du es in auth-utils.ts so definiert hast.
    console.log(`User ${session.id} (${session.name}) bestellt gerade...`);

    // 2. Validierung (Beispiel)
    if (!cartItems || cartItems.length === 0) {
      return { error: "Dein Warenkorb ist leer." };
    }

    // 3. Preis berechnen (immer auf dem Server validieren!)
    const totalAmount = cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );

    // 4. Datenbank-Logik (Beispielhafter Ablauf)
    // Hier würdest du z.B. deine DB-Funktion aufrufen:
    // const newOrder = await db.order.create({
    //   data: { userId: session.id, items: cartItems, total: totalAmount }
    // });

    console.log(`Bestellung erfolgreich erstellt. Betrag: ${totalAmount}€`);

    // 5. Erfolg: Weiterleitung zur Bestätigungsseite oder Rückgabe
    // redirect("/checkout/success");

    return { success: true, message: "Bestellung erfolgreich erhalten!" };
  } catch (error) {
    console.error("Fehler beim Erstellen der Bestellung:", error);
    return { error: "Fehler beim Verarbeiten der Bestellung." };
  }
}
