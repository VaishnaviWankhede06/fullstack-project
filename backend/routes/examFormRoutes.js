// const express = require("express");
// const router = express.Router();
// const examFormController = require("../controllers/examFormController");

// router.post("/", examFormController.submitExamForm);
// router.get("/", examFormController.getAllExamForms); // Admin view

// module.exports = router;


const express = require('express');
const router = express.Router();
const {
  submitExamForm,
  getAllExamForms
} = require('../controllers/examFormController');

router.post('/', submitExamForm); // POST /api/exam-forms
router.get('/', getAllExamForms); // GET /api/exam-forms (Admin)


router.get('/test', (req, res) => {
  res.send('✅ Exam Form API is working!');
});
module.exports = router;
