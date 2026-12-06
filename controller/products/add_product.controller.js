const PRODUCTS = require("../../models/products.models.js");
const upload_to_cloudinary = require("../../services/upload_to_cloudinary.services.js");
const add_product = async (req, res) => {
  try {
    const { name, category, price, description, unit } = req.body;

    if (!name || !category || !price || !description || !unit) {
      return res.status(400).json({
        status: 400,
        message: "All required fields are required",
        data: null,
      });
    }
    if (!req.file) {
      return res.status(400).json({
        status: 400,
        message: "Product image is required",
        data: null,
      });
    }
    const img = await upload_to_cloudinary(req.file.buffer);

    const new_product = await PRODUCTS.create({
      name,
      category,
      price: +price,
      description,
      unit: +unit,
      image_url: img.url,
      image_id: img.img_id,
    });

    return res.status(201).json({
      status: 201,
      message: "Product added successfully",
      data: null,
    });
  } catch (error) {
    console.log(error.message);

    return res.status(500).json({
      status: 500,
      message: error.message,
      data: null,
    });
  }
};
module.exports = add_product;
