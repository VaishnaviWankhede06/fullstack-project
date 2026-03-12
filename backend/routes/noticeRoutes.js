const express = require("express");
const router = express.Router();
const noticeController = require("../controllers/noticeController");

// Admin adds a notice
router.post("/", noticeController.createNotice);

// Student or admin fetches notices (optional courseId)
router.get("/", noticeController.getAllNotices); // all
router.get("/:courseId", noticeController.getAllNotices); // filtered by course

module.exports = router;
