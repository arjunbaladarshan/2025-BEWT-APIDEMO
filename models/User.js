const mongoose = require("mongoose");

const schema = mongoose.Schema({
  name: String,
  email: String,
  password: String,
  isEmailVerified: Boolean,
});

module.exports = mongoose.model("User", schema);
