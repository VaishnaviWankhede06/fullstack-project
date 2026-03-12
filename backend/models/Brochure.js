const mongoose = require('mongoose');

const brochureSchema = new mongoose.Schema({
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'CourseDetail', required: true },
 
  fileUrl: { type: String, required: true },
 
}, { timestamps: true });

module.exports = mongoose.model('Brochure', brochureSchema);