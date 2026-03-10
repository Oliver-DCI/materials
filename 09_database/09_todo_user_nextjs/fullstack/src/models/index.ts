// src/models/index.ts
import sequelize from "../config/sequelize";
import User from "./User";
import Todo from "./Todo";
import { connectDB } from "@/lib/db";

connectDB();
const models = { User, Todo };

// Singleton-Marker für den Next.js Hot-Reload
const globalForModels = global as unknown as {
  __models_initialized?: boolean;
};

if (!globalForModels.__models_initialized) {
  // --- BEZIEHUNGEN HIER ZENTRAL DEFINIEREN ---

  User.hasMany(Todo, {
    foreignKey: "user_id",
    as: "todos",
    onDelete: "CASCADE",
  });

  Todo.belongsTo(User, {
    foreignKey: "user_id",
    as: "user",
  });

  globalForModels.__models_initialized = true;
  console.log("✅ Sequelize associations initialized.");
}

export { sequelize, User, Todo };
export default models;
