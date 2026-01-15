const express = require("express");
const bodyParser = require("body-parser");
const controller_environment = require("./src/environment/controller");
const app = express();

app.use("/", bodyParser.json());
app.use("/", controller_environment);

app.use("/", (err, req, res, next) => {
  res.status(500).send(err.message);
});

app.listen(3000, () => {
  console.log("ready");
});
