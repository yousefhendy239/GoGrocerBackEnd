const mongoose = require("mongoose");
const USER = require("../../models/user profile/user.model.js");

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: 400,
        message: "Invalid user ID!",
        data: null,
      });
    }

    const user = await USER.findByIdAndDelete(id);

    if (!user) {
      return res.status(404).json({
        status: 404,
        message: "User not found!",
        data: null,
      });
    }

    return res.status(200).json({
      status: 200,
      message: "User deleted successfully!",
      data: null,
    });
  } catch (error) {
    return res.status(500).json({
      status: 500,
      message: "Internal server error",
      data: null,
    });
  }
};

module.exports = deleteUser;
