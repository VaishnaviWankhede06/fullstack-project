

const Admission = require('../models/Admission');
const { CourseDetail } = require('../models/Course');
const { Inquiry } = require('../models/Inquiry'); // ✅ Only this one for Inquiry
const User = require('../models/User');
const {Course}=  require('../models/Course');
exports.getDashboardStats = async (req, res) => {
  try {
   

    const totalCourses = await Course.countDocuments();
    const totalInquiries = await Inquiry.countDocuments();
    const totalStudents = await User.countDocuments({ role: 'student' });
    const totalAdmissions = await Admission.countDocuments();
    

    res.status(200).json({
      totalCourses,
      totalInquiries,
      totalStudents,
      totalAdmissions
    });
  } catch (error) {
    console.error("❌ Dashboard stats error:", error);
    res.status(500).json({ message: "Failed to fetch dashboard stats", error: error.message });
  }
};





// exports.getDashboardStats1 = async (req, res) => {
//   try {
//     const admissions = await Admission.find().populate('course');
//     const courses = await Course.find();

//     const paid = admissions.filter(a => a.feeStatus === 'Paid').length;
//     const pending = admissions.length - paid;

//     const courseStats = courses.map(course => {
//       const count = admissions.filter(a => a.course?._id.toString() === course._id.toString()).length;
//       return { title: course.title, count };
//     });

//     res.json({
//       admissionsStats: { paid, pending },
//       courseStats,
//     });
//   } catch (error) {
//     res.status(500).json({ error: 'Dashboard stats error' });
//   }
// };


exports.getDashboardStats1 = async (req, res) => {
  try {
    const admissions = await Admission.find().populate('course');
    const courseDetails = await CourseDetail.find().populate('courses'); // ✅ matches schema

    const paid = admissions.filter(a => a.feeStatus === 'Paid').length;
    const pending = admissions.length - paid;



    // Group admissions by CourseDetail group
    const groupedStats = courseDetails.map(detail => {
      const courseIds = detail.courses.map(c => c._id.toString()); // ✅ safe now
      const count = admissions.filter(a =>
        a.course && courseIds.includes(a.course._id.toString())
      ).length;

      return { title: detail.title, count };
    });

    res.json({
      admissionsStats: { paid, pending },
      courseStats: groupedStats, // Used for bar chart
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Dashboard stats error' });
  }
};