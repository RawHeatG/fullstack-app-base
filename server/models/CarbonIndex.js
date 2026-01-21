const mongoose = require("mongoose");

const carbonIndexSchema = new mongoose.Schema({
  date: {
    type: String,
    required: true,
  },
  carbonIndex: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model("CarbonIndex", carbonIndexSchema);
