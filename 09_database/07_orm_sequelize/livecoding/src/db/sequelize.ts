import { Sequelize } from "sequelize";

// Wir laden die URL aus der .env Datei
const dbUrl = process.env.DATABASE_URL;

if (!dbUrl) {
  throw new Error("DATABASE_URL ist nicht in der .env definiert!");
}

export const sequelize = new Sequelize(dbUrl, {
  dialect: "postgres", // Wir sagen Sequelize, dass wir Postgres nutzen
  logging: false, // Setze auf 'console.log', um die SQL-Befehle im Terminal zu sehen
});
