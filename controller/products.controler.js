const Product = require("../models/products.models");
const cloudinary = require("../config/cloudinary");

exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.status(200).json({
      status: "success",
      message: "Products fetched",
      data: products,
    });
  } catch (err) {
    res.status(500).json({
      status: "error",
      message: err.message,
      data: null,
    });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({
        status: "error",
        message: "Product not found",
        data: null,
      });
    }
    res.status(200).json({
      status: "success",
      message: "Product fetched",
      data: product,
    });
  } catch (err) {
    res.status(400).json({
      status: "error",
      message: err.message,
      data: null,
    });
  }
};

exports.addProduct = async (req, res) => {
  try {
    const { name, category, price, description, unit, rating, reviews, badge } =
      req.body;
    const product = await Product.create({
      name,
      category,
      price,
      description,
      unit,
      rating,
      reviews,
      badge,
      image: req.file ? req.file.path : "",
      imagePublicId: req.file ? req.file.filename : "",
    });
    res.status(201).json({
      status: "success",
      message: "Product created",
      data: product,
    });
  } catch (err) {
    res.status(400).json({
      status: "error",
      message: err.message,
      data: null,
    });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({
        status: "error",
        message: "Product not found",
        data: null,
      });
    }

    const fields = [
      "name",
      "category",
      "price",
      "description",
      "unit",
      "rating",
      "reviews",
      "badge",
    ];
    fields.forEach((f) => {
      if (req.body[f] !== undefined) product[f] = req.body[f];
    });

    if (req.file) {
      if (product.imagePublicId) {
        await cloudinary.uploader.destroy(product.imagePublicId);
      }
      product.image = req.file.path;
      product.imagePublicId = req.file.filename;
    }

    await product.save();
    res.status(200).json({
      status: "success",
      message: "Product updated",
      data: product,
    });
  } catch (err) {
    res.status(400).json({
      status: "error",
      message: err.message,
      data: null,
    });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({
        status: "error",
        message: "Product not found",
        data: null,
      });
    }

    if (product.imagePublicId) {
      await cloudinary.uploader.destroy(product.imagePublicId);
    }

    await product.deleteOne();
    res.status(200).json({
      status: "success",
      message: "Product deleted",
      data: null,
    });
  } catch (err) {
    res.status(500).json({
      status: "error",
      message: err.message,
      data: null,
    });
  }
};