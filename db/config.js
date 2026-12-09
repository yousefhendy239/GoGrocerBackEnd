
const mongoose = require("mongoose");

let ready_connection = null;

const connectDB = async () => {
  try {
    const MONGO_URL = process.env.DB_LINK;

    if (!MONGO_URL) {
      throw new Error("DB_LINK is missing");
    }

    if (mongoose.connection.readyState === 1) {
      return mongoose.connection;
    }

    if (ready_connection) {
      return ready_connection;
    }

    ready_connection = mongoose
      .connect(MONGO_URL, {
        maxPoolSize: 5,
      })
      .then(() => {
        console.log("DB connected");
        return mongoose.connection;
      })
      .catch((err) => {
        console.log("error in DB:", err.message);
        ready_connection = null;
        throw err;
      });

    return await ready_connection;
  } catch (err) {
    console.log("error in DB connection:", err.message);
    ready_connection = null;
    return ready_connection;
  }
};

module.exports = connectDB;
