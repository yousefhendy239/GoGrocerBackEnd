const express = require("express");
const connectDB = require("./db/config.js");
require("dotenv").config();

const app = express();
app.use(express.json());

connectDB();

app.get("/", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "Server is running successfully",
    data: null,
  });
});

app.use((req, res) => {
  res.status(404).json({
    status: "error",
    message: "Route not found",
    data: null,
  });
});

module.exports = app;
