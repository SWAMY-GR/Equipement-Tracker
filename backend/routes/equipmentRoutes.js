const express = require("express");
const router = express.Router();
const db = require("../db");


router.get("/", (req, res) => {
db.all("SELECT * FROM equipment", [], (err, rows) => {
if (err) return res.status(500).json(err);
res.json(rows);
});
});


router.post("/", (req, res) => {
const { name, type, status, lastCleanedDate } = req.body;
if (!name || !type || !status || !lastCleanedDate) {
return res.status(400).json({ message: "All fields required" });
}


db.run(
"INSERT INTO equipment (name, type, status, lastCleanedDate) VALUES (?,?,?,?)",
[name, type, status, lastCleanedDate],
function (err) {
if (err) return res.status(500).json(err);
res.json({ id: this.lastID });
}
);
});


router.put("/:id", (req, res) => {
const { name, type, status, lastCleanedDate } = req.body;
db.run(
"UPDATE equipment SET name=?, type=?, status=?, lastCleanedDate=? WHERE id=?",
[name, type, status, lastCleanedDate, req.params.id],
err => {
if (err) return res.status(500).json(err);
res.json({ message: "Updated" });
}
);
});


router.delete("/:id", (req, res) => {
db.run("DELETE FROM equipment WHERE id=?", [req.params.id], err => {
if (err) return res.status(500).json(err);
res.json({ message: "Deleted" });
});
});


module.exports = router;