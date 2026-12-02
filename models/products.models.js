const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ["Fruits", "Vegetables", "Bakery", "Pantry", "Organic"],
    },
    price: { type: Number, required: true, min: 0 },
    unit: { type: String, default: "each" },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    badge: { type: String, default: "" },
    image: { type: String, default: "" },
    imagePublicId: { type: String, default: "" },
  },
  { timestamps: true }
);

productSchema.set("toJSON", {
  virtuals: true,
  versionKey: false,
  transform: (_, ret) => {
    delete ret._id;
    delete ret.imagePublicId;
    return ret;
  },
});

module.exports = mongoose.model("Product", productSchema);