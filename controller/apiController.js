const api = require("../model/schemaApi");
const fs = require("fs");
const apiSchema = require("../model/schemaApi");
const path = require("path");

module.exports.getData = async (req, res) => {
  try {
    const alldata = await api.find();

    res.status(200).json({ msg: "all Data is here to show !!", data: alldata });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Internal Server Error !!" });
  }
};

module.exports.addData = async (req, res) => {
  try {
    console.log(req.body, req.file);

    let imagepath = "";

    if (req.file) {
      imagepath = apiSchema.imagePath + req.file.originalname;
    }

    let addProduct = {
      name: req.body.name,
      image: imagepath,
      price: req.body.price,
    };

    const addData = await api.create(addProduct);

    res.status(200).json({ msg: "Data was Added !!", data: addData });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Internal Server Error !!" });
  }
};

module.exports.updateData = async (req, res) => {
  try {
    const updateId = req.params._id;
    const oneObject = await api.findById(updateId);

    if (!oneObject) {
      return res.status(404).json({ msg: "Data not found" });
    }

    let newImage = oneObject.image; // default old image

    // If a new file was uploaded
    if (req.file) {
      newImage = req.file.filename;

      // delete old image safely
      const oldPath = path.join(__dirname, "..", oneObject.image);
      if (fs.existsSync(oldPath)) {
        fs.unlinkSync(oldPath);
      }
    }

    const updatedData = await api.findByIdAndUpdate(
      updateId,
      { ...req.body, image: newImage },
      { new: true }
    );

    res
      .status(200)
      .json({ msg: "Data was updated successfully !!", data: updatedData });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Internal Server Error !!" });
  }
};

module.exports.deleteData = async (req, res) => {
  try {
    const deleteData = await api.findByIdAndDelete(req.params.id);

    res
      .status(200)
      .json({ msg: "Data was Deleted succssefuly !!", data: deleteData });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Internal Server Error !!" });
  }
};
