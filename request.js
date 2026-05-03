const express = require("express");
const router = express.Router();
const Request = require("../models/Request");

router.post("/", async (req, res) => {
  await new Request(req.body).save();
  res.json({ success: true });
});

router.get("/", async (req, res) => {
  const data = await Request.find().sort({ createdAt: -1 });
  res.json(data);
});

router.delete("/:id", async (req, res) => {
  await Request.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

module.exports = router;