
const mongoose = require("mongoose");

const cart_model = require("../../models/cart.model.js");

const get_cart = async (req, res) => {
  try {
    // Get user ID from authentication middleware
    const userId = req.user?._id;

    // Check if user is authenticated
    if (!userId) {
      return res.status(401).json({
        status: 401,
        message: "User is not authenticated",
        data: null,
      });
    }

    // Validate user ID
    if (!mongoose.isValidObjectId(userId)) {
      return res.status(400).json({
        status: 400,
        message: "Invalid user ID",
        data: null,
      });
    }

    // Find user's cart and populate product details
    const cart = await cart_model
      .findOne({ user: userId })
      .populate("items.product");

    // Check if cart exists
    if (!cart) {
      return res.status(404).json({
        status: 404,
        message: "Cart not found",
        data: null,
      });
    }

    // Return cart data
    return res.status(200).json({
      status: 200,
      message: "Cart fetched successfully",
      data: cart,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      status: 500,
      message: "Server error",
      data: null,
    });
  }
};

module.exports = get_cart;
