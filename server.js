const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const qrRoutes = require("./routes/qrRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("✅ MongoDB Connected");
  })
  .catch((err) => {
    console.log(err);
  });

// Routes
app.use("/api/qr", qrRoutes);

// Test Route
app.get("/", (req, res) => {
  res.send("🚀 QR Code Generator Backend Running");
});

// Start Server
app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});