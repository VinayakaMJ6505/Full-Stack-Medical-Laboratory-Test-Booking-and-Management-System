const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/tests", require("./routes/testRoutes"));
app.use("/bookings", require("./routes/bookingRoutes"));
app.get("/", (req, res) => {
  res.send("Backend Working ✅");
});
app.listen(5000, () => console.log("Server running on port 5000"));