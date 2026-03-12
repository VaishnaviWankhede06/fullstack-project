const express = require('express');
const router = express.Router();
const { getStudentCourses } = require('../controllers/studentController');

router.get("/:email/courses", getStudentCourses);

module.exports = router;

