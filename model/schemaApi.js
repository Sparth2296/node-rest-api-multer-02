const mongoose = require("mongoose");
const multer = require("multer");
const path = require("path");
const imgPath = "upload/image/";

const apiSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
});

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, "..", imgPath));
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  },
});

apiSchema.statics.uploads = multer({ storage: storage }).single("image");
apiSchema.statics.imagePath = imgPath;

const api = mongoose.model("api", apiSchema);

module.exports = api;
