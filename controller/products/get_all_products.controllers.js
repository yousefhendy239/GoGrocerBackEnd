const product_model = require("../../models/products.models.js");

const get_all_products = async (req, res) => {
  // write logic in scope

  try {
    const products = await product_model.find({});
    res.status(200).json({
      status: 200,
      message: "Products fetched successfully",
      data: products,
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      message: error.message,
      data: null,
    });
  }
};

module.exports = get_all_products;
