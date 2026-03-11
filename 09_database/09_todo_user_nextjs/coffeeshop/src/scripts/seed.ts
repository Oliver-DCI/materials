import { connectDB } from "@/lib/connectDb";
import { Product, User, Order } from "@/models/index";

export async function seedDatabase() {
  await connectDB();
  try {
    // 1. Tabellen leeren (Reihenfolge wichtig wegen Foreign Keys!)
    await Order.destroy({ where: {}, truncate: true, cascade: true });
    await User.destroy({ where: {}, truncate: true, cascade: true });
    await Product.destroy({ where: {}, truncate: true, cascade: true });

    // 2. User erstellen
    const users = await User.bulkCreate(
      [
        { username: "antonio", email: "antonio@test.com", balance: 50.0 },
        { username: "julia", email: "julia@test.com", balance: 25.5 },
        { username: "max", email: "max@test.com", balance: 10.0 },
        { username: "lena", email: "lena@test.com", balance: 100.0 },
        { username: "coffee_lover", email: "coffee@test.com", balance: 15.0 },
      ],
      { returning: true },
    ); // returning: true stellt sicher, dass wir IDs bekommen

    // 3. Produkte erstellen
    const products = await Product.bulkCreate(
      [
        { name: "Espresso", price: 2.5, stock: 50, category: "Coffee" },
        { name: "Cappuccino", price: 3.8, stock: 30, category: "Coffee" },
        { name: "Latte Macchiato", price: 4.2, stock: 20, category: "Coffee" },
        { name: "Flat White", price: 4.5, stock: 15, category: "Coffee" },
        { name: "Iced Coffee", price: 4.0, stock: 10, category: "Coffee" }, // Stock auf 10 für Tests
        { name: "Grüner Tee", price: 3.0, stock: 25, category: "Tea" },
        { name: "Schokomuffin", price: 2.8, stock: 8, category: "Food" },
      ],
      { returning: true },
    );

    // 4. Fake Orders erstellen
    // Wir nehmen ein paar IDs aus den gerade erstellten Datensätzen
    const antonio = users.find((u) => u.username === "antonio");
    const julia = users.find((u) => u.username === "julia");
    const espresso = products.find((p) => p.name === "Espresso");
    const muffin = products.find((p) => p.name === "Schokomuffin");

    if (antonio && julia && espresso && muffin) {
      await Order.bulkCreate([
        {
          user_id: antonio.id,
          product_id: espresso.id,
          quantity: 2,
          unit_price: espresso.price,
          total_price: espresso.price * 2,
          created_at: new Date(),
        },
        {
          user_id: julia.id,
          product_id: muffin.id,
          quantity: 1,
          unit_price: muffin.price,
          total_price: muffin.price,
          created_at: new Date(),
        },
        {
          user_id: antonio.id,
          product_id: muffin.id,
          quantity: 3,
          unit_price: muffin.price,
          total_price: muffin.price * 3,
          created_at: new Date(),
        },
      ]);
    }

    console.log(
      "🌱 Datenbank erfolgreich mit Usern, Produkten und Orders gefüllt!",
    );
  } catch (error) {
    console.error("❌ Fehler beim Seeding:", error);
  }
}

seedDatabase();
