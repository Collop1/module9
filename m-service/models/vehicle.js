const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const vehicleSchema = new Schema({
  make: { type: String, trim: true },
  model: { type: String, trim: true },
  year: { type: String }
});

module.exports = mongoose.model("vehicle", vehicleSchema);