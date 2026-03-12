// const { getAllImages, AddImage , DeleteImage } = require( "../controllers/galleryController");
// const express = require('express');
// const router = express.Router();

// router.get('/',getAllImages);
// router.post('/',AddImage);
// router.delete('/:id',DeleteImage);
// module.exports = router;

const express = require("express");
const router = express.Router();
const upload = require("../middlewares/upload"); // ✅ Import Multer config
const { getAllImages, AddImage, DeleteImage } = require("../controllers/galleryController");

// ✅ Get all images
router.get("/", getAllImages);

// ✅ Upload image with caption/category
router.post("/", upload.single("image"), AddImage); // 👈 include Multer middleware

// ✅ Delete image by ID
router.delete("/:id", DeleteImage);

module.exports = router;
