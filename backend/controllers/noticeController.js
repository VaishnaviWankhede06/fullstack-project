// const Notice = require("../models/Notice");

// exports.createNotice = async (req, res) => {
//   try {
//     const newNotice = new Notice(req.body);
//     await newNotice.save();
//     res.status(201).json(newNotice);
//   } catch (err) {
//     res.status(500).json({ message: "Failed to create notice", err });
//   }
// };

// exports.getAllNotices = async (req, res) => {
//   try {
//     const { courseId } = req.params;

//     const query = courseId ? { course: courseId } : {};
//     const notices = await Notice.find(query)
//       .sort({ date: -1 })
//       .limit(10)
//       .populate("course", "title");

//     res.json(notices);
//   } catch (err) {
//     res.status(500).json({ message: "Failed to fetch notices", err });
//   }
// };


const Notice = require("../models/Notice");

// @desc    Create a new notice
// @route   POST /api/notices
exports.createNotice = async (req, res) => {
  try {
    const { title, message, courseIds } = req.body;

    const newNotice = new Notice({
      title,
      message,
      courseIds, // array of course IDs
    });

    await newNotice.save();
    res.status(201).json({ message: "Notice created successfully" });
  } catch (error) {
    console.error("Error creating notice:", error);
    res.status(500).json({ message: "Server error", error });
  }
};

// @desc    Get all notices
// @route   GET /api/notices
exports.getAllNotices = async (req, res) => {
  try {
    const notices = await Notice.find().populate("courseIds", "title");
    res.status(200).json(notices);
  } catch (error) {
    console.error("Error fetching notices:", error);
    res.status(500).json({ message: "Server error", error });
  }
};
