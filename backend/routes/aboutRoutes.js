const express = require('express')
const router = express.Router();

const {getAbout , setAbout} = require('../controllers/aboutController');

router.get('/',getAbout);

router.post('/',setAbout);

module.exports = router;