
const mongoose = require("mongoose");

const cart_model = require("../../models/cart.model.js");
const product_model = require("../../models/products.models.js");

const add_to_cart = async (req, res) => {
  try {
    // Get product ID and quantity from request body
    const { productId, quantity } = req.body;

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

    // Validate product ID
    if (!mongoose.isValidObjectId(productId)) {
      return res.status(400).json({
        status: 400,
        message: "Invalid product ID",
        data: null,
      });
    }

    // Validate quantity
    if (!Number.isInteger(quantity) || quantity < 1) {
      return res.status(400).json({
        status: 400,
        message: "Quantity must be a positive integer",
        data: null,
      });
    }

    // Check if product exists
    const product = await product_model.findById(productId);

    if (!product) {
      return res.status(404).json({
        status: 404,
        message: "Product not found",
        data: null,
      });
    }

    // Find user's cart or create a new one
    let cart = await cart_model.findOne({ user: userId });

    if (!cart) {
      cart = new cart_model({
        user: userId,
        items: [],
      });
    }

    // Check if product already exists in cart
    const existingItem = cart.items.find(
      (item) => item.product.toString() === productId
    );

    if (existingItem) {
      // Increase existing product quantity
      existingItem.quantity += quantity;
    } else {
      // Add new product to cart
      cart.items.push({
        product: productId,
        quantity: quantity,
      });
    }

    // Save cart
    await cart.save();

    // Return updated cart
    const updatedCart = await cart_model
      .findById(cart._id)
      .populate("items.product");

    return res.status(200).json({
      status: 200,
      message: "Product added to cart successfully",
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

module.exports = add_to_cart;
