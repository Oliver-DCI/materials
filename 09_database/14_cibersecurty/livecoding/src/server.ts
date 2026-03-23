import express from "express";
import { sequelize } from "./db";

const app = express();
app.use(express.json());

async function start() {
  await sequelize.sync({ force: true });

  app.listen(3000, () => {
    console.log("Server läuft auf Port 3000");
  });
}

start();
