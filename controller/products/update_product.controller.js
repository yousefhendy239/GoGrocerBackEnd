const Product = require("../../models/products.models");
const cloudinary = require("../../config/cloudinary");

const updateProduct = async (req, res) => {
  try {
  
    const id = req.params.id;
    const product = await Product.findById(id);

  
    if (!product) {
      return res.status(404).json({
        status: "error",
        message: "Product not found",
        data: null,
      });
    }

   
    if (req.body.name) {
      product.name = req.body.name;
    }
    if (req.body.category) {
      product.category = req.body.category;
    }
    if (req.body.price) {
      product.price = req.body.price;
    }
    if (req.body.unit) {
      product.unit = req.body.unit;
    }
    if (req.body.rating) {
      product.rating = req.body.rating;
    }
    if (req.body.badge) {
      product.badge = req.body.badge;
    }

   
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
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
      data: null,
    });
  }
};

module.exports = updateProduct;