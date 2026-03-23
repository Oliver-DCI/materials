import express from "express";
import { sequelize } from "./db";
import { User } from "./models/User";
import bcrypt from "bcryptjs";

const app = express();
app.use(express.json());

async function start() {
  await sequelize.sync({ alter: true });

  /* await User.create({
    username: "admin",
    email: "admin@test.com",
    password: "123456!Aa",
  }); */
  app.post("/login_injection", async (req, res) => {
    const { email, password } = req.body;
    try {
      const query = `SELECT * FROM users WHERE email = '${email}' AND password = '${password}'`;

      const [user] = await sequelize.query(query);
      console.log("results: ", user);
      if (user.length > 0) {
        return res.json({ msg: "Login erfolgreich" });
      } else {
        return res.status(401).json({ msg: "Login Fehlgeschlagen" });
      }
    } catch (error) {
      console.error("Fehler beiem Logiin", error);
      res.status(500).json({ msg: "Server error" });
    }
  });

  app.post("/login", async (req, res) => {
    const { email, password } = req.body;
    try {
     if(!email || !password) {
      return res.status(400).json({msg: "Password oder Email ist falsch"})
     }  
     const user = await User.findOne(
      { where: {email}}
     )
    if (!user) {
      return res.status(401).json({ msg: "Password oder Email ist falsch" });
    }     
    
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ msg: "Password oder Email ist falsch" });
    }
    
    res.json({msg: "Login erforgreich "})
    } catch (error) {
      console.error("Fehler beiem Logiin", error);
      res.status(500).json({ msg: "Server error" });
    }
  });

  

  app.listen(3000, () => {
    console.log("Server läuft auf Port 3000");
  });
}

start();
