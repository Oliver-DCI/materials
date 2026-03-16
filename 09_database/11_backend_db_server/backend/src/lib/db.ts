import sequelize from "../config/sequelize";
//import "@/models";

let isConnected = false;

export const connectDB = async () => {
  if (isConnected) return;

  try {
    await sequelize.authenticate();
    console.log("✅ Verbindung zur Datenbank erfolgreich.");

    await sequelize.sync({ alter: true });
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
