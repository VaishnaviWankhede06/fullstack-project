const express = require("express")
const router = express.Router();

const {getAllTestimonials, createTestimonial , deleteTestimonial} = require("../controllers/testimonialController")

const upload = require("../middlewares/upload");

router.get('/',getAllTestimonials);

router.post( "/", upload.single("photo"),createTestimonial);
router.delete('/:id',deleteTestimonial);

module.exports = router;