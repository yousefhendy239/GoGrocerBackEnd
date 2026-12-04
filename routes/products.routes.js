const express = require("express");
const get_all_products = require("../controller/products/get_all_products.controllers.js");
const get_single_products = require("../controller/products/get_single_products.controllers.js");
const router = express.Router();

router.get("/", get_all_products);
router.get("/:id", get_single_products);
router.post("/add");
module.exports = router;
