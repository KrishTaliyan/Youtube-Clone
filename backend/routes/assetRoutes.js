const express = require("express");
const router = express.Router();
const assetController = require("../controllers/assetController");

router.post("/upload", assetController.uploadAsset);
router.get("/all", assetController.getAssets);
router.delete("/:id", assetController.deleteAsset);

module.exports = router;