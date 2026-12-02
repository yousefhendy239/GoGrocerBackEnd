const product_model = require("../../models/products.models.js");

const get_all_products = async (req, res) => {
  // write logic in scope

  try {
    const products = await product_model.find().sort({ createdAt: -1 });

    res.status(200).json({
      status: "success",
      message: "Products fetched successfully",
      data: products,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
      data: null,
    });
  }
};

module.exports = get_all_products;
