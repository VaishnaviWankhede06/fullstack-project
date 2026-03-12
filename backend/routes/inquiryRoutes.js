const express = require('express');
const router = express.Router();

const {createInquiry , getAllInquiry , deleteInquiry, getAdmissionProcess, setAdmissionProcess} = require("../controllers/inquiryController");

router.post("/", createInquiry);
router.get('/',getAllInquiry);
router.delete('/:id', deleteInquiry);
router.get('/process',getAdmissionProcess);
router.post('/process',setAdmissionProcess);

module.exports = router;