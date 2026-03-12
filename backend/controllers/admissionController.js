const Admission = require("../models/Admission");

// exports.createAdmission = async (req, res) => {
//   try {
//     const newAdmission = await Admission.create(req.body);
//     res.status(201).json(newAdmission);
//   } catch (err) {
//     res.status(500).json({ message: "Error creating admission", err });
//   }
// };

// exports.getAdmissions = async (req, res) => {
//   try {
//     const admissions = await Admission.find().sort({ createdAt: -1 });
//     res.json(admissions);
//   } catch (err) {
//     res.status(500).json({ message: "Error fetching admissions", err });
//   }
// };

// exports.deleteAdmission = async (req, res) => {
//   try {
//     const deleted = await Admission.findByIdAndDelete(req.params.id);
//     if (!deleted) return res.status(404).json({ message: "Admission not found" });
//     res.json({ message: "Admission deleted" });
//   } catch (err) {
//     res.status(500).json({ message: "Error deleting admission", err });
//   }
// };


exports.createAdmission = async (req, res) => {
  try {
    const newAdmission = await Admission.create(req.body);
    res.status(201).json(newAdmission);
  } catch (err) {
    res.status(500).json({ message: "Error creating admission", err });
  }
};

exports.getAdmissions = async (req, res) => {
  try {
    const admissions = await Admission.find().sort({ createdAt: -1 }).populate('course');
    res.json(admissions);
  } catch (err) {
    res.status(500).json({ message: "Error fetching admissions", err });
  }
};

// For Student Panel: Get admission by email (or token-based auth)
exports.getAdmissionByEmail = async (req, res) => {
  const { email } = req.params;

  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }

  try {
    const admission = await Admission.findOne({ email }).populate("course");
    if (!admission) {
      return res.status(404).json({ message: "No admission found" });
    }
    res.json(admission);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};



exports.deleteAdmission = async (req, res) => {
  try {
    const deleted = await Admission.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Admission not found" });
    res.json({ message: "Admission deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting admission", err });
  }
};

//search admissions 


exports.searchAdmission = async (req, res) => {
  const { query } = req.query;

  try {
    if (!query || !query.trim()) {
      return res.status(400).json({ message: "Query is required" });
    }

    const regex = new RegExp(query, "i");

    // Get all admissions with populated course title
    const admissions = await Admission.find()
      .populate("course", "title")
      .sort({ createdAt: -1 });

    // Filter in JS: match fullName, email, OR course.title
    const filtered = admissions.filter(a => {
      const nameMatch = a.fullName && regex.test(a.fullName);
      const emailMatch = a.email && regex.test(a.email);
      const courseMatch = a.course?.title && regex.test(a.course.title);
      return nameMatch || emailMatch || courseMatch;
    });

    res.json(filtered);
  } catch (err) {
    console.error("Search error:", err);
    res.status(500).json({ message: "Search failed", error: err.message });
  }
};
