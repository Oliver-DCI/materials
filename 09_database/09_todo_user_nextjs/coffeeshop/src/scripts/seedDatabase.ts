import { connectDB } from "@/lib/connectDb";
import { Product, User } from "@/models/index";

export async function seedDatabase() {
  await connectDB();
  try {
    // 1. Bestehende Daten löschen, um sauber zu starten (Optional)
    // ACHTUNG: Das löscht wirklich alles in diesen Tabellen!
    await User.destroy({ where: {}, truncate: true, cascade: true });
    await Product.destroy({ where: {}, truncate: true, cascade: true });

    // 2. 5 Test-User erstellen
    await User.bulkCreate([
      { username: "antonio", email: "antonio@test.com", balance: 50.0 },
      { username: "julia", email: "julia@test.com", balance: 25.5 },
      { username: "max", email: "max@test.com", balance: 10.0 },
      { username: "lena", email: "lena@test.com", balance: 100.0 },
      { username: "coffee_lover", email: "coffee@test.com", balance: 15.0 },
    ]);

    // 3. 10 Coffee-Shop Produkte erstellen
    await Product.bulkCreate([
      { name: "Espresso", price: 2.5, stock: 50, category: "Coffee" },
      { name: "Cappuccino", price: 3.8, stock: 30, category: "Coffee" },
      { name: "Latte Macchiato", price: 4.2, stock: 20, category: "Coffee" },
      { name: "Flat White", price: 4.5, stock: 15, category: "Coffee" },
      { name: "Iced Coffee", price: 4.0, stock: 0, category: "Coffee" },
      { name: "Grüner Tee", price: 3.0, stock: 25, category: "Tea" },
      { name: "Früchtetee", price: 3.0, stock: 25, category: "Tea" },
      { name: "Buttercroissant", price: 2.2, stock: 12, category: "Food" },
      { name: "Schokomuffin", price: 2.8, stock: 8, category: "Food" },
      { name: "Belegtes Baguette", price: 5.5, stock: 5, category: "Food" },
    ]);

    console.log("🌱 Datenbank erfolgreich mit Testdaten gefüllt!");
  } catch (error) {
    console.error("❌ Fehler beim Seeding:", error);
  }
}
seedDatabase();
