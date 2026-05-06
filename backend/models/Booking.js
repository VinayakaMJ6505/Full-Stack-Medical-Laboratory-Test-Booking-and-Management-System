const mongoose = require("mongoose");

const BookingSchema = new mongoose.Schema({
  name: String,
  age: Number,
  gender: String,
  tests: [String],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Booking", BookingSchema);