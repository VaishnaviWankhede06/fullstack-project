const express = require('express');
const router = express.Router();
const multer = require('multer');

const {uploadBrochure ,getBrochureByCourse} = require('../controllers/brochureController')


const storage = multer.diskStorage({
    destination:(req, res, cb) =>cb(null,'uploads/brochure'),
    filename:(req,file,cb)=> cb(null,`${Date.now()}-${file.originalname}`)
});
const upload = multer({storage});

router.post('/brochure/upload',upload.single('file'),uploadBrochure);
router.get('/student/:courseId', getBrochureByCourse);
module.exports = router;