/* import { Sequelize } from "sequelize";

// Wir laden die URL aus der .env Datei
const dbUrl = process.env.DATABASE_URL;

if (!dbUrl) {
  throw new Error("DATABASE_URL ist nicht in der .env definiert!");
}

export const sequelize = new Sequelize(dbUrl, {
  dialect: "postgres", // Wir sagen Sequelize, dass wir Postgres nutzen
  logging: false, // Setze auf 'console.log', um die SQL-Befehle im Terminal zu sehen
});
 */

import sequelize from "../config/sequelize";

//import se from "../db/sequelize";
//import "@/models";

let isConnected = false;

export const connectDB = async () => {
  if (isConnected) return;

  try {
    await sequelize.authenticate();
    console.log("✅ Verbindung zur Datenbank erfolgreich.");

    await sequelize.sync();
    isConnected = true;

    console.log("✅ Tabellen wurden synchronisiert.");
  } catch (error: any) {
    console.error("❌ Fehler beim Verbinden oder Synchronisieren:");
    console.error(`Grund: ${error.message}`);

    if (error.name === "SequelizeUnknownConstraintError") {
      console.error(
        "Tipp: Ein Constraint-Konflikt liegt vor. Versuche 'force: true' oder lösche den Constraint manuell in Postgres.",
      );
    }

    throw error; // Re-throw, damit main() in server.ts den Prozess beenden kann
  }
};
