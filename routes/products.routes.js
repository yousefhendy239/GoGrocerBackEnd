const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload.middleware");
const {
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} = require("../controller/products.controler");

router.get("/", getProducts);
router.get("/:id", getProductById);
router.put("/:id", upload.single("image"), updateProduct);
router.delete("/:id", deleteProduct);

module.exports = router;