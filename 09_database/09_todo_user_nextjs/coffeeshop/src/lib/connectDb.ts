// In deiner sequelize.ts oder einem Start-Script
//import sequelize from "../db/sequelize";
import { seedDatabase } from "@/scripts/seedDatabase";
import sequelize from "../config/sequelize";
import "@/models";

let isConnected = false;

export const connectDB = async () => {
  if (isConnected) return;

  try {
    await sequelize.authenticate();
    console.log("✅ Verbindung zur Datenbank erfolgreich.");

    // sync() erstellt die Tabellen, falls sie nicht existieren
    // { alter: true } passt die Tabellen an, wenn du das Model änderst
    await sequelize.sync({ alter: true });
    isConnected = true;
    //
    //await seedDatabase()
    console.log("✅ Alle Models wurden synchronisiert.");
  } catch (error) {
    console.error("❌ Fehler beim Verbinden zur Datenbank:", error);
    throw error;
  }
};
