const mongoose = require("mongoose");

const examFormSchema = new mongoose.Schema({
  studentName: String,
  email: String,
  course: { type: mongoose.Schema.Types.ObjectId, ref: "Course" },
  examType: String,
  preferredDate: Date,
  message: String,
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("ExamForm", examFormSchema);
