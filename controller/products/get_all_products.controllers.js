const PRODUCTS = require("../../models/products.models");

const get_all_products = async (req, res) => {
  // write logic in scope

  try {
    //-------
    const { page = 1, limit = 10 } = req.query;

    const skip = (page - 1) * limit;

    const [total_product, products] = await Promise.all([
      PRODUCTS.countDocuments(),
      PRODUCTS.find({}).limit(limit).skip(skip),
    ]);

    // return number

    const total_page = Math.ceil(total_product / limit);
    //-------

    res.status(200).json({
      status: 200,
      message: "Products fetched successfully",
      data: {
        current_page: page,
        limit,
        total_page,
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

module.exports = get_all_products;
