const mongoose = require("mongoose");

mongoose.connect("mongodb://localhost:27017/multerAPI");

const db = mongoose.connection;

db.once("opne", (err) => {
  if (err) {
    console.log("Database connection failed");
  }
  console.log("Database connected successfully");
});
