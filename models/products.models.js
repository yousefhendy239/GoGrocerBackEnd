const mongoose = require("mongoose");

const Product_Schema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    description: { type: String, default: "" },
    image_url: { type: String, required: true },
    image_id: { type: String, required: true },

    unit: { type: String, default: "each" },

    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviews: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true },
);

const PRODUCTS = mongoose.model("products", Product_Schema);
module.exports = PRODUCTS;
