"use server";
import { getSession } from "@/lib/auth-utils";

export async function placeOrderAction(cartItems: any[]) {
  const user = await getSession();

  if (!user) return { error: "Bitte logge dich ein, um zu bestellen." };

  // Hier kommt morgen die MongoDB/Sequelize Logik rein:
  // await db.orders.create({ userId: user.id, items: cartItems });

  console.log(`Bestellung für ${user.name} erhalten:`, cartItems);

  return { success: true };
}
