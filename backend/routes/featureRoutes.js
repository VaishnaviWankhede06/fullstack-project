const express =require("express")
const router = express.Router();

const {getFeatures, createFeatures, updateFeature, deleteFeature } = require('../controllers/featureController')

const uploadFeature = require("../middlewares/featureUpload");

router.get('/',getFeatures);
router.post(
  "/",
  uploadFeature.single("image"),
  createFeatures
);
router.put('/:id',updateFeature);
router.delete('/:id',deleteFeature);

module.exports = router;