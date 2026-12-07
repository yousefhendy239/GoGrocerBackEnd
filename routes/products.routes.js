const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload.middleware");
const {
  getProducts,
  getProductById 
} = require("../controller/products.controler");

const updateProduct = require("../controller/products/update_product.controller");
const deleteProduct = require("../controller/products/delete_product.controller");

router.get("/", getProducts);
router.get("/:id", getProductById);
router.put("/:id", upload.single("image"), updateProduct);
router.delete("/:id", deleteProduct);

module.exports = router;