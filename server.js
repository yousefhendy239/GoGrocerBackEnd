
const dns = require("node:dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);

require("dotenv").config();

const app = require("./app.js");
const connectDB = require("./db/config.js");

const PORT = process.env.PORT || 7000;

async function startServer() {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.log("Failed to start server:", error.message);
  }
}


startServer();

app.on("error", () => {
  console.log("app crashed");
  process.exit(1);
});

module.exports = app;

