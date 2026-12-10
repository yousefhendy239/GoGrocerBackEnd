const PRODUCTS = require("../../models/products.models");

const get_all_products_without_pagination = async (req, res) => {
  try {
    const products = await PRODUCTS.find({});

    res.status(200).json({
      status: 200,
      message: "All products fetched successfully",
      data: {
        products,
      },
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      message: error.message,
      data: null,
    });
  }
};

module.exports = get_all_products_without_pagination;
