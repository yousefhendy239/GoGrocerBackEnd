const mongoose = require("mongoose");
const product_model = require("../../models/products.models.js");

const get_single_products = async (req, res) => {
  //write logic in scope
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        status: "error",
        message: "Invalid product id",
        data: null,
      });
    }

    const product = await product_model.findById(id);

    if (!product) {
      return res.status(404).json({
        status: "error",
        message: "Product not found",
        data: null,
      });
    }

    res.status(200).json({
      status: "success",
      message: "Product fetched successfully",
      data: product,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
      data: null,
    });
  }
};

module.exports = get_single_products;
