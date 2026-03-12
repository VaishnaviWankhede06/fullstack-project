const Admission = require('../models/Admission');

exports.getStudentCourses = async (req, res) => {
  const { email } = req.params;

  try {
    const admissions = await Admission.find({ email }).populate('course');

    if (!admissions || admissions.length === 0) {
      return res.status(404).json({ message: "No courses found for this student." });
    }

    res.status(200).json(admissions);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
