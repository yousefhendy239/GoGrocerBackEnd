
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
        serverSelectionTimeoutMS: 10000,
      })
      .then(() => {
        console.log("DB connected");
        return mongoose.connection;
      })
      .catch((err) => {
        console.log("Database Error:", err.message);
        ready_connection = null;
        throw err;
      });

    return await ready_connection;

  } catch (err) {
    console.log("Connection Error:", err.message);
    throw err;
  }
};

module.exports = connectDB;
