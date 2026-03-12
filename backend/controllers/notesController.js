const Notes = require('../models/Notes');

exports.uploadNote = async (req, res) => {
  const { title, courseId } = req.body;
  if (!req.file) return res.status(400).json({ message: "File is required" });

  try {
    const newNote = new Notes({
      title,
      course: courseId,
      fileUrl: `/uploads/notes/${req.file.filename}`,
    });
       
    await newNote.save();
    res.status(201).json(newNote);
  } catch (err) {
    res.status(500).json({ message: "Error uploading note", error: err.message });
  }
};

exports.getNotesByCourse = async (req, res) => {
  try {
    const notes = await Notes.find({ course: req.params.courseId });
    res.json(notes);
  } catch (err) {
    res.status(500).json({ message: "Error fetching notes", error: err.message });
  }
};
