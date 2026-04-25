import mongoose from "mongoose";
import express from "express";

const Animal = mongoose.model(
  "Animal",
  new mongoose.Schema({
    typ: String,
    status: String, // happy
  }),
);

const app = express();
const url = "mongodb://localhost:27017/zoo";

const connectDB = async () => {
  try {
    await mongoose.connect(url);
    console.log("Meine Db läuft");
  } catch (err) {
    console.log("Datenbank köonnte nicht starten", err);
  }
};

connectDB();

app.get("/", async (_req, res) => {
  console.log("list... Tiere");
  const animales = await Animal.find();

  return res.json(animales);
});

app.get("/creat", async (_req, res) => {
  console.log("creat .....");
  await Animal.create({ typ: "Ente", status: "Glücklich in Docker" });
  return res.status(201).json({ msg: "ok" });
});

app.listen(3000, () => console.log("listening..."));
