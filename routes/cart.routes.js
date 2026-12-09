
const express = require("express");
const router = express.Router();

// Import Cart Controllers
const add_to_cart = require("../controller/cart/add_to_cart.controller.js");
const get_cart = require("../controller/cart/get_cart.controller.js");
const update_cart = require("../controller/cart/update_cart.controller.js");
const remove_from_cart = require("../controller/cart/remove_from_cart.controller.js");

// Cart Routes
router.post("/", add_to_cart);
router.get("/", get_cart);
router.put("/", update_cart);
router.delete("/:productId", remove_from_cart);

module.exports = router;
