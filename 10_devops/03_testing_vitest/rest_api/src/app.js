import express from "express";

const app = express();

const users = [
  { id: 1, name: "Jana" },
  { id: 2, name: "Mina" },
];

app.use(express.json());

/*============================
 *
 * GET all Users
 *
 *=============================*/
app.get("/", (req, res) => {
  res.json("All users");
});

/*============================
 *
 * GET /:id - Einen spezifischen User finden
 *
 *=============================*/
app.get("/:id", (req, res) => {
  const user = users.find((u) => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ msg: "User nicht gefunden" });
  res.json(user);
});

/*============================
 *
 *  POST /users - Einen neuen User erstellen
 *
 *=============================*/
app.post("/", (req, res) => {
  const newUser = {
    id: users.length + 1,
    name: req.body.name,
  };
  users.push(newUser);
  res.status(201).json(newUser);
});

//app.listen(3000, () => console.log("server is running at port 3000"));
export default app;
