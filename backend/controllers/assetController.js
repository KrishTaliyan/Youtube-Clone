const Asset = require("../models/assets");
const multer = require("multer");
const cloudinary = require("cloudinary").v2;
require("dotenv").config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const upload = multer({ dest: "temp/" });

exports.uploadAsset = [
  upload.single("file"),
  async (req, res) => {
    try {
      if (!req.file)
        return res.status(400).json({ error: "No file uploaded" });

      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: "assets",
        resource_type: "auto",
      });

      const newAsset = await Asset.create({
        filename: result.public_id,
        originalname: req.file.originalname,
        filetype: result.resource_type,
        url: result.secure_url,
        public_id: result.public_id,
        size: result.bytes,
        visibility: req.body.visibility,
        uploadedBy: req.body.user,
      });

      res.json(newAsset);
    } catch (err) {
      console.log(err);
      res.status(500).json(err);
    }
  },
];

exports.getAssets = async (req, res) => {
  const assets = await Asset.find().sort({ createdAt: -1 });
  res.json(assets);
};

exports.deleteAsset = async (req, res) => {
  const asset = await Asset.findById(req.params.id);

  await cloudinary.uploader.destroy(asset.public_id, {
    resource_type: asset.filetype,
  });

  await Asset.findByIdAndDelete(req.params.id);

  res.json({ message: "Deleted" });
};