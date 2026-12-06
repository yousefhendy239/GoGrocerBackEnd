require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./db/config.js");
const productsRoutes = require("./routes/products.routes");
const cartRoutes = require("./routes/cart.routes");

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

app.get("/", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "Server is running successfully",
    data: null,
  });
});

app.use("/api/v1/products", productsRoutes);
app.use("/api/v1/cart", cartRoutes);
app.use((req, res) => {
  res.status(404).json({
    status: "error",
    message: "Route not found",
    data: null,
  });
});

module.exports = app;