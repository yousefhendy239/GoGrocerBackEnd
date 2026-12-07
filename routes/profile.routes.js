const express = require("express");
const router = express.Router();

const get_all_users = require("../controller/users profile/get_all_users.controller.js");
const get_single_user = require("../controller/users profile/get_single_user.controller.js");
const edit_user = require("../controller/users profile/edit_user.controller.js");
const delete_user = require("../controller/users profile/delete_user.controller.js");

router.get("/", get_all_users);
router.get("/profile", auth.middleware, get_single_user);
router.put("/:id", auth.middleware, edit_user);
router.delete("/:id", delete_user);

module.exports = router;
