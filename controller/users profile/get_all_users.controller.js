const USER = require("../../models/user profile/user.model.js");

const getAllUsers = async (req, res) => {
  try {
    const users = await USER.find().select("-password");

    return res.status(200).json({
      status: 200,
      message: "Users retrieved successfully",
      data: users,
    });
  } catch (error) {
    return res.status(500).json({
      status: 500,
      message: "Internal server error",
      data: null,
    });
  }
};

module.exports = getAllUsers;
