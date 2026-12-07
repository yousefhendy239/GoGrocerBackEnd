const app = require("./app.js");
require("dotenv").config();

const PORT = process.env.PORT || 7000;

app.listen(PORT, () => {
  console.log("app running");
});

app.on("error", () => {
  console.log("app crashed");
  process.exit(1);
});

module.exports = app;
