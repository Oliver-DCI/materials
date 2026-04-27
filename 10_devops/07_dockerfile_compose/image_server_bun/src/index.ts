import express from "express";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  //res.send("<h1>Todo API läuft mit Bun + Docker 🚀</h1>");
  res.json({ mgs: "Todo API läuft mit Bun + Docker 🚀" });
});

app.listen(3000, () => {
  console.log("Server läuft auf http://localhost:3000");
});
