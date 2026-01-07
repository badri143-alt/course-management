const express = require("express");
const db = require("../db/database");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

/* CREATE COURSE */
router.post("/courses",(req, res) => {
  const { name, description, instructor } = req.body;

  db.run(
    "INSERT INTO courses (name, description, instructor) VALUES (?, ?, ?)",
    [name, description, instructor],
    function (err) {
      if (err) {
        return res.status(500).json({ message: "Insert failed" });
      }
      res.status(201).json({ message: "Course created" });
    }
  );
});

/* READ COURSES */
router.get("/courses", (req, res) => {
  db.all("SELECT * FROM courses", [],    (err, rows) => {
    if (err) {
      return res.status(500).json({ message: "Fetch failed" });
    }
    res.json(rows);
  });
});

/* DELETE COURSE */
router.delete("/course/:id", (req, res) => {
  const { id } = req.params;

  db.run("DELETE FROM courses WHERE id = ?", [id], function (err) {
    if (err) {
      return res.status(500).json({ message: "Delete failed" });
    }

    if (this.changes === 0) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.status(200).json({ message: "Deleted successfully" });
  });
});

module.exports = router;
