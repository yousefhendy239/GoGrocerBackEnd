require("dotenv").config();
const express = require("express");
const connectDB = require("./db/config.js");
const app = express();
app.use(express.json());

const product_router = require("./routes/products.routes.js");

connectDB();

app.use("/api/v1/products", product_router);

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
