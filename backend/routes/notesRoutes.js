const express = require('express');
const router = express.Router();
const multer = require('multer');
const { uploadNote, getNotesByCourse } = require('../controllers/notesController');

// Configure multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/notes'),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
});
const upload = multer({ storage });

// Admin Route: Upload Note
router.post('/admin/upload', upload.single('file'), uploadNote);

// Student Route: Get Notes by Course
router.get('/student/:courseId', getNotesByCourse);

module.exports = router;
