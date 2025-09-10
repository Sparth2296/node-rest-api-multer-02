const express = require("express");
const app = express();
const port = 3000;
const db = require("./config/db");
const path = require("path");

app.use("/upload", express.static(path.join(__dirname, "upload")));

app.use(express.urlencoded());

app.use("/", require("./router/indexRouter"));

app.listen(port, () => console.log(`Example app listening on port ${port}!`));
