const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload.middleware");
const {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} = require("../controller/products.controler");

router.get("/", getProducts);
router.post("/", upload.single("image"), addProduct);
router.put("/:id", upload.single("image"), updateProduct);
router.delete("/:id", deleteProduct);

module.exports = router;