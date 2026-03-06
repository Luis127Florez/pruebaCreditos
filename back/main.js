const express = require("express");
const { testDb } = require("./libs/db/database");
const { routers } = require("./router");
const bodyParser = require("body-parser");
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors('*'));

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.use(bodyParser.json());

app.use("/api", routers);

testDb();

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
