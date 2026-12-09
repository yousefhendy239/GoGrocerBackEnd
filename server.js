require("dotenv").config();

const app = require("./app.js");

const PORT = process.env.PORT || 7000;

app.listen(PORT, () => {
  console.log("server runnig");
});

app.on("error", () => {
  console.log("app crashed");
  process.exit(1);
});

module.exports = app;
