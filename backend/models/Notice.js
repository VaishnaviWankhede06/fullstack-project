// const mongoose = require("mongoose");

// const noticeSchema = new mongoose.Schema({
//   title: { type: String, required: true },
//   message: { type: String, required: true },
//   date: { type: Date, default: Date.now },
//   course: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "Course",
//     default: null,
//   },
// });

// module.exports = mongoose.model("Notice", noticeSchema);

const mongoose = require('mongoose');

const noticeSchema = new mongoose.Schema({
  title: String,
  message: String,
  courseIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Course' }], // ✅ multiple courses
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Notice', noticeSchema);