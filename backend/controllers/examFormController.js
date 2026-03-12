const ExamForm = require("../models/ExamForm");

// POST - Submit Exam Form
exports.submitExamForm = async (req, res) => {
   
  try {
    const newForm = new ExamForm(req.body);
    await newForm.save();
    res.status(201).json({ message: "Form submitted successfully" });
  } catch (error) {
    console.error("❌ Error submitting exam form:", error);  // <-- Log the real issue
    res.status(500).json({ message: "Error submitting form", error });
  }
};


// GET - Get All Exam Form Entries (Admin use)
exports.getAllExamForms = async (req, res) => {
  try {
    const forms = await ExamForm.find().populate("course", "title");
    res.status(200).json(forms);
  } catch (error) {
    res.status(500).json({ message: "Error fetching forms", error });
  }
};
