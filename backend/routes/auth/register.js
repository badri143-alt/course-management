const express = require("express");
const bcrypt = require("bcryptjs");
const db = require("../../db/database");

const router = express.Router();

router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields required" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  db.run(
    "INSERT INTO users (name, email, password) VALUES (?,?,?)",
    [name, email, hashedPassword],
    function (err) {
      if (err) {
        return res.status(400).json({ message: "Email already exists" });
      }
      res.json({ message: "User registered successfully" });
    }
  );
});

module.exports = router;
