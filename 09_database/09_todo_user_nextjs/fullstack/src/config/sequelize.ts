import { Sequelize } from "sequelize";
//import * as pg from "../../../node_modules/@types/pg";
import pg from "pg";

const dbName = process.env.DB_NAME as string;
const dbUser = process.env.DB_USER as string;
const dbPassword = process.env.DB_PASSWORD || "";
const dbHost = process.env.DB_HOST as string;
const dbPort = Number(process.env.DB_PORT) || 5432;

// Singleton-Logik für Next.js
const globalForSequelize = global as unknown as { sequelize: Sequelize };

const sequelize =
  globalForSequelize.sequelize ||
  new Sequelize(dbName, dbUser, dbPassword, {
    host: dbHost,
    port: dbPort,
    dialect: "postgres",
    dialectModule: pg,
    logging: false, // Auf true setzen, wenn du SQL-Logs sehen willst
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  });

if (process.env.NODE_ENV !== "production")
  globalForSequelize.sequelize = sequelize;

// WICHTIG: KEINE User/Todo Importe oben!
// Erst wenn sequelize exportiert ist, laden wir die Models/Beziehungen.
//import "../../models/index";
//import "../models/index";

export default sequelize;
