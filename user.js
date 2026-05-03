const express = require("express");
const router = express.Router();
const db = require("../config/db");

// SIGNUP API
router.post("/register", (req, res) => {
  const { name, phone, blood_group, city, address } = req.body;

  const sql =
    "INSERT INTO users (name, phone, blood_group, city, address) VALUES (?, ?, ?, ?, ?)";

  db.query(sql, [name, phone, blood_group, city, address], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({
      message: "User created successfully",
      userId: result.insertId
    });
  });
});

module.exports = router;

router.post("/login", (req, res) => {
  const { phone } = req.body;

  const sql = "SELECT * FROM users WHERE phone = ?";

  db.query(sql, [phone], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (result.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      message: "Login successful",
      user: result[0]
    });
  });
});