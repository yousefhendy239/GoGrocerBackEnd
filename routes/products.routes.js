const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload.middleware");
const {
  updateProduct,
  deleteProduct,
} = require("../controller/products.controler");
const get_all_products = require("../controller/products/get_all_products.controllers.js");
const get_single_products = require("../controller/products/get_single_products.controllers.js");
const add_product = require("../controller/products/add_product.controller.js");
const uploader = require("../middleware/uploader.middleware.js");

router.get("/", get_all_products);
router.get("/:id", get_single_products);
router.post("/addproduct", uploader.single("image"), add_product);
router.put("/:id", upload.single("image"), updateProduct);
router.delete("/:id", deleteProduct);

module.exports = router;
