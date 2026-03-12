const mongoose = require('mongoose');

const notesSchema = new mongoose.Schema({
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  title: { type: String, required: true },
  fileUrl: { type: String, required: true },
  uploadedBy: { type: String, enum: ['admin'], default: 'admin' },
}, { timestamps: true });

module.exports = mongoose.model('Notes', notesSchema);
