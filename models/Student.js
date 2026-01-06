const mongoose = require("mongoose");

const schema = mongoose.Schema({
  name: String,
  roll: Number,
});

module.exports = mongoose.model("Student", schema, "student");
