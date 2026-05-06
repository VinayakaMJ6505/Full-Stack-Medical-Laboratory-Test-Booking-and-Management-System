const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");

router.post("/", async (req, res) => {
  const booking = new Booking(req.body);
  const saved = await booking.save();
  res.json(saved);
});

module.exports = router;