const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  typeOfUser: {
    type: String,
    enum: ["admin", "learner", "instructor"],
    lowercase: true,
    required: true
  }
});

module.exports = mongoose.model("User", userSchema);
