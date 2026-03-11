import sequelize from "../config/sequelize";
import User from "./User";
import Order from "./Order";
import Product from "./Product";

// Zentrales Objekt für den Export
const db = {
  User,
  Order,
  Product,
  sequelize,
};

// Wir prüfen ein globales Flag, damit Next.js das nicht bei jedem Refresh doppelt macht
if (!(global as any).modelsInitialized) {
  console.log("🛠  Initialisiere Datenbank-Relationen...");

  // User <-> Order
  User.hasMany(Order, { as: "orders", foreignKey: "user_id" });
  Order.belongsTo(User, { as: "user", foreignKey: "user_id" });

  // Order <-> Product
  Order.belongsTo(Product, { as: "product", foreignKey: "product_id" });
  Product.hasMany(Order, { as: "orders", foreignKey: "product_id" });

  (global as any).modelsInitialized = true;
  console.log("✅ Relationen erfolgreich gesetzt!");
}

export { User, Order, Product, sequelize };
export default db;
