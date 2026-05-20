const {Course} = require('../models/Course');


// Search controller for course suggestions
exports.searchCourses = async (req, res) => {
  const { query } = req.query;

  try {
    if (!query || query.trim() === "") {
      return res.status(400).json({ message: "Query is required" });
    }

    const courses = await Course.find({
      title: { $regex: query, $options: 'i' },
    }).select("title slug");

    res.json(courses);
  } catch (error) {
    console.error("Search error:", error);
    res.status(500).json({ message: "Search failed" });
  }
};

//get  courses by category
exports.getCoursesByCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;

    const courses = await Course.find({ category: categoryId })
      .populate("category", "name")
      .populate("subjects", "name");

    if (!courses || courses.length === 0) {
      return res.status(404).json({ message: "No courses found for this category" });
    }

    res.status(200).json(courses);
  } catch (error) {
    console.error("Error fetching courses by category:", error);
    res.status(500).json({ message: "Server error", error });
  }
};





// 📚 Get all courses
exports.getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find()
      .populate("category", "name")
      .populate("subjects", "name");

    res.status(200).json(courses);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};




// ⭐ Get featured courses
exports.getFeaturedCourses = async (req, res) => {
  try {
    const courses = await Course.find({ isFeatured: true })
      .populate("category", "name")
      .populate("subjects", "name");

    res.status(200).json(courses);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};




// 📄 Get single course by ID
exports.getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate("category", "name")
      .populate("subjects", "name");

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.status(200).json(course);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};


// //put - update a course

exports.updateCourse = async (req, res) => {
  try {
    let updateData = { ...req.body };

    // ✅ parse subjects
    if (req.body.subjects) {
      updateData.subjects = JSON.parse(req.body.subjects);
    }

    // ✅ parse facilities
    if (req.body.facilities) {
      updateData.facilities = JSON.parse(req.body.facilities);
    }

    if (req.file) {
      updateData.image = req.file.path;
    }

    const updated = await Course.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    res.status(200).json(updated);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error", error });
  }
};

exports.createCourse = async (req, res) => {
  try {

    console.log("BODY:", req.body);
console.log("FILE:", req.file);

    let subjects = [];
    let facilities = [];

    try {
      subjects = req.body.subjects ? JSON.parse(req.body.subjects) : [];
    } catch {}

    try {
      facilities = req.body.facilities ? JSON.parse(req.body.facilities) : [];
    } catch {}

    const courseData = {
      ...req.body,
      subjects,
      facilities,
      certificateAvailable: req.body.certificateAvailable === "true",
      isFeatured: req.body.isFeatured === "true",
      image: req.file ? req.file.path : "",
    };

    const newCourse = new Course(courseData);
    const savedCourse = await newCourse.save();

    res.status(200).json(savedCourse);
  } catch (error) {
    console.log(error);
    res.status(400).json({ message: "Invalid data", error: error.message });
  }
};

// exports.updateCourse = async (req, res) => {
//   try {
//     const updateData = {
//       ...req.body,
//     };

//     if (req.file) {
//       updateData.image = req.file.path;
//     }

//     const updated = await Course.findByIdAndUpdate(
//       req.params.id,
//       updateData,
//       { new: true }
//     );

//     if (!updated) {
//       return res.status(404).json({ message: "Course not found" });
//     }

//     res.status(200).json(updated);
//   } catch (error) {
//     console.log(error);
//     res.status(500).json({ message: "Server error", error });
//   }
// };

// delete a course
exports.deleteCourse = async (req, res) => {
    try{
        const deleted = await Course.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ message: "Course not found" });
        res.status(200).json({ message: "Course deleted successfully" });
    }  catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

