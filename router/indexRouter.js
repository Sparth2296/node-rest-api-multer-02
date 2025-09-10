const express = require("express");
const apiSchema = require("../model/schemaApi");
const apictl = require("../controller/apiController");

const router = express.Router();

router.get("/", apictl.getData);
router.post("/adddata", apiSchema.uploads, apictl.addData);
router.put("/update/:_id", apiSchema.uploads, apictl.updateData);
router.delete("/delete/:id", apictl.deleteData);

module.exports = router;
