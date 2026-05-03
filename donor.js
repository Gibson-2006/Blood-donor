const express = require("express");
const router = express.Router();
const Donor = require("../models/Donor");

router.post("/", async (req, res) => {
  await new Donor(req.body).save();
  res.json({ success: true });
});

router.get("/", async (req, res) => {
  const { bloodGroup, location } = req.query;

  let filter = {};
  if (bloodGroup) filter.bloodGroup = bloodGroup;
  if (location) filter.location = { $regex: location, $options: "i" };

  const donors = await Donor.find(filter);
  res.json(donors);
});

module.exports = router;