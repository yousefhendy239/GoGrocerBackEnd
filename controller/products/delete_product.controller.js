const Product = require("../../models/products.models");
const cloudinary = require("../../config/cloudinary");

const deleteProduct = async (req, res) => {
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

   
    if (product.imagePublicId) {
      await cloudinary.uploader.destroy(product.imagePublicId);
    }

   
    await Product.findByIdAndDelete(id);

    res.status(200).json({
      status: "success",
      message: "Product deleted",
      data: null,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
      data: null,
    });
  }
};

module.exports = deleteProduct;