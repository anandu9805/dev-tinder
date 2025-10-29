const express = require("express");
const app = express();
app.listen(3000, () => {
  console.log("Server is running");
});
app.use("/hello", (req, res) => {
  res.send("Hello to the world");
});
