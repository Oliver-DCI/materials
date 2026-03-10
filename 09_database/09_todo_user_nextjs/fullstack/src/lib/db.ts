// In deiner sequelize.ts oder einem Start-Script
import sequelize from "@/config/sequelize";
import "@/models";

let isConnected = false;

export const connectDB = async () => {
  if (isConnected) return;

  try {
    await sequelize.authenticate();
    console.log("✅ Verbindung zur Datenbank erfolgreich.");

    await sequelize.sync({ alter: true });
    isConnected = true;

    console.log("✅ Alle Models wurden synchronisiert.");
  } catch (error) {
    console.error("❌ Fehler beim Verbinden zur Datenbank:", error);
    throw error;
  }
};
