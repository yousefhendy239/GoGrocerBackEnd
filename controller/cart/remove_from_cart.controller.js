
const mongoose = require("mongoose");

const cart_model = require("../../models/cart.model.js");

const remove_from_cart = async (req, res) => {
  try {
    // Get user ID from authentication middleware
    const userId = req.user?._id;

    // Get product ID from request parameters
    const { productId } = req.params;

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

    // Validate product ID
    if (!mongoose.isValidObjectId(productId)) {
      return res.status(400).json({
        status: 400,
        message: "Invalid product ID",
        data: null,
      });
    }

    // Find user's cart
    const cart = await cart_model.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({
        status: 404,
        message: "Cart not found",
        data: null,
      });
    }

    // Check if product exists in cart
    const itemExists = cart.items.some(
      (item) => item.product.toString() === productId
    );

    if (!itemExists) {
      return res.status(404).json({
        status: 404,
        message: "Product not found in cart",
        data: null,
      });
    }

    // Remove product from cart
    cart.items = cart.items.filter(
      (item) => item.product.toString() !== productId
    );

    // Save updated cart
    await cart.save();

    // Return updated cart
    const updatedCart = await cart_model
      .findById(cart._id)
      .populate("items.product");

    return res.status(200).json({
      status: 200,
      message: "Product removed from cart successfully",
      data: updatedCart,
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

module.exports = remove_from_cart;
