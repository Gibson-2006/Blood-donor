const mongoose = require("mongoose");

const donorSchema = new mongoose.Schema({
  name: String,
  bloodGroup: String,
  location: String,
  contact: String,
  available: { type: Boolean, default: true }
});

module.exports = mongoose.model("Donor", donorSchema);