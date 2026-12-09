require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./db/config.js");
const productsRoutes = require("./routes/products.routes");
const cartRoutes = require("./routes/cart.routes");
const profileRoutes = require("./routes/profile.routes.js");

const authRoutes = require("./routes/auth.routes");

const app = express();

app.use(express.json());
//------
const allowed_origin = [
  "https://go-grocer-eta.vercel.app",
  "http://localhost:5173",
];
app.use(
  cors({
    origin: (origin, next) => {
      //test enay tool test
      if (!origin) {
        return next(null, true);
      }




      if (allowed_origin.includes(origin)) {
        return next(null, true);
      }

      return next(null, false);
    },
  }),
);
//----------
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (er) {
    console.log(er.message);
    res.status(500).json({
      status: 500,
      message: `${er.message || "server down please try again later"}`,
      data: null,
    });
  }
});


// Home Route
app.get("/", (req, res) => {
  res.status(200).json({
    status: 200,
    message: "Server is running successfully",
    data: null,
  });
});



app.use("/api/auth", authRoutes);
app.use("/api/v1/products", productsRoutes);
app.use("/api/v1/cart", cartRoutes);
app.use("/api/v1/profile", profileRoutes);

app.use((req, res) => {
  res.status(404).json({
    status: 404,
    message: "Route not found",
    data: null,
  });
});

module.exports = app;
