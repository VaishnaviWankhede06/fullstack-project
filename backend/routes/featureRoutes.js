const express =require("express")
const router = express.Router();

const {getFeatures, createFeatures, updateFeature, deleteFeature } = require('../controllers/featureController')

router.get('/',getFeatures);
router.post('/',createFeatures);
router.put('/:id',updateFeature);
router.delete('/:id',deleteFeature);

module.exports = router;