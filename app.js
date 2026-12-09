
const express = require("express");

require("dotenv").config();

const authRoutes = require("./routes/auth.routes");

const app = express();

app.use(express.json());

// Database Connection


// Authentication Routes
app.use("/api/auth", authRoutes);

// Home Route
app.get("/", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "Server is running successfully",
    data: null,
  });
});

// Not Found
app.use((req, res) => {
  res.status(404).json({
    status: "error",
    message: "Route not found",
    data: null,
  });
});

module.exports = app;
