import express from "express";
const app = express();
app.use(express.json());
app.get("/", (req, res) => {
    res.send("<h1>Todo API läuft mit NPM  + Docker 🚀</h1>");
});
app.listen(3000, () => {
    console.log("Server läuft auf http://localhost:3000");
});
