
const express = require("express");
const router = express.Router();
const db = require("../config/db");

// CREATE
router.post("/", (req, res) => {
  const { names, sex, address, phone, email } = req.body;
  db.query(
    "INSERT INTO clients (Names, Sex, Address, Phone, Email) VALUES (?,?,?,?,?)",
    [names, sex, address, phone, email],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.status(201).json({ message: "Client added" });
    }
  );
});

// READ
router.get("/", (req, res) => {
  db.query("SELECT * FROM clients", (err, rows) => {
    if (err) return res.status(500).json(err);
    res.status(200).json(rows);
  });
});

// UPDATE
router.put("/:id", (req, res) => {
  const { names, sex, address, phone, email } = req.body;
  db.query(
    "UPDATE clients SET Names=?, Sex=?, Address=?, Phone=?, Email=? WHERE ID=?",
    [names, sex, address, phone, email, req.params.id],
    err => {
      if (err) return res.status(500).json(err);
      res.status(200).json({ message: "Client updated" });
    }
  );
});

// DELETE
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM clients WHERE ID=?", [req.params.id], err => {
    if (err) return res.status(500).json(err);
    res.status(200).json({ message: "Client deleted" });
  });
});

module.exports = router;
