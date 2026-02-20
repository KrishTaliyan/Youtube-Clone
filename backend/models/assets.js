const mongoose = require("mongoose");

const assetSchema = new mongoose.Schema(
  {
    filename: String,
    originalname: String,
    filetype: String,
    url: String,
    public_id: String,
    size: Number,
    visibility: String,
    uploadedBy: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Asset", assetSchema);