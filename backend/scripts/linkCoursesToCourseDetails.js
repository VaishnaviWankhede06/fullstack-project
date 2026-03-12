// const mongoose = require('mongoose');
// const {Course, CourseDetail} = require('../models/Course');
// const dotenv = require('dotenv');
// dotenv.config();
// // Replace with your DB
// mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });

// const courseMappings = {
//   "Nursery to UKG": ["Nursery", "LKG", "UKG"],
//   "1st to 4th Standard": ["1st Standard", "2nd Standard", "3rd Standard", "4th Standard"],
//   "5th to 7th Standard": ["5th Standard", "6th Standard", "7th Standard"],
//   "8th to 10th State/CBSE": ["8th Standard", "9th Standard", "10th Standard"],
//   "11th / 12th Science (PCM/PCB)": ["11th Science", "12th Science PCM", "12th PCB"],
//   "11th / 12th Commerce": ["11th Commerce", "12th Commerce"],
//   "11th / 12th Arts": ["11th Arts", "12th Arts"],
//   "JEE (Mains + Advanced)": ["JEE Foundation", "JEE Advanced"],
//   "NEET": ["NEET Foundation", "NEET Advanced"],
//   "MHT-CET": ["MHT-CET 11th", "MHT-CET 12th"],
//   "Polytechnic": ["1st Year Polytechnic - Mechanical", "2nd Year Polytechnic - Mechanical","3rd Year Polytechnic - Mechanical","1st Year Polytechnic - Civil","2nd Year Polytechnic - Civil", "3rd Year Polytechnic - Civil",],
//   "Engineering": ["4th Year Civil", "4th Year Electrical", "1st Year CSE","1st Year Mechanical","2nd Year Electrical","3rd Year CSE","3rd Year Mechanical", "3rd Year Civil","3rd Year Electrical","4th Year CSE", "4th Year Mechanical","1st Year Civil","1st Year Electrical","2nd Year CSE","2nd Year Mechanical","2nd Year Civil","3rd Year Mechanical", "Engineering 4th Year"],
//   "MPSC / UPSC Foundation": ["MPSC", "UPSC Foundation"],
//   "Police Bharti": ["NDA - National Defence Academy",],
//   "SSC": ["SSC CGL", "SSC CHSL"]
// };

// async function linkCourses() {
//   try {
//      if (groupTitle === "Engineering") {
//     console.log("Matched Engineering course titles:", matchingCourses.map(c => c.title));
//   }
//     const allCourses = await Course.find({});

//     for (const [groupTitle, courseTitles] of Object.entries(courseMappings)) {
//       const matchingCourses = allCourses.filter(c => courseTitles.includes(c.title));
//       const courseIds = matchingCourses.map(c => c._id);

//       const result = await CourseDetail.findOneAndUpdate(
//         { title: groupTitle },
//         { $set: { courses: courseIds } },
//         { new: true }
//       );

//       if (result) {
//         console.log(`✅ Updated "${groupTitle}" with ${courseIds.length} courses`);
//       } else {
//         console.warn(`⚠️  CourseDetail "${groupTitle}" not found`);
//       }
//     }

//     console.log("🎉 Linking complete!");
//     mongoose.disconnect();
//   } catch (error) {
//     console.error("❌ Error updating course details:", error);
//   }
// }

// linkCourses();


const mongoose = require('mongoose');
const { Course, CourseDetail } = require('../models/Course');
const dotenv = require('dotenv');
dotenv.config();

// Connect to DB
mongoose.connect(process.env.MONGO_URI);

const courseMappings = {
  "Nursery to UKG": ["Nursery", "LKG", "UKG"],
  "1st to 4th Standard": ["1st Standard", "2nd Standard", "3rd Standard", "4th Standard"],
  "5th to 7th Standard": ["5th Standard", "6th Standard", "7th Standard"],
  "8th to 10th State/CBSE": ["8th Standard", "9th Standard", "10th Standard"],
  "11th / 12th Science (PCM/PCB)": ["11th Science", "12th Science PCM", "12th PCB"],
  "11th / 12th Commerce": ["11th Commerce", "12th Commerce"],
  "11th / 12th Arts": ["11th Arts", "12th Arts"],
  "JEE (Mains + Advanced)": ["JEE Foundation", "JEE Advanced"],
  "NEET": ["NEET Foundation", "NEET Advanced"],
  "MHT-CET": ["MHT-CET 11th", "MHT-CET 12th"],
  "Polytechnic": [
    "1st Year Polytechnic - Mechanical", "2nd Year Polytechnic - Mechanical", "3rd Year Polytechnic - Mechanical",
    "1st Year Polytechnic - Civil", "2nd Year Polytechnic - Civil", "3rd Year Polytechnic - Civil"
  ],
  "Engineering": [
    "4th Year Civil", "4th Year Electrical", "1st Year CSE", "1st Year Mechanical",
    "2nd Year Electrical", "3rd Year CSE", "3rd Year Mechanical", "3rd Year Civil",
    "3rd Year Electrical", "4th Year CSE", "4th Year Mechanical", "1st Year Civil",
    "1st Year Electrical", "2nd Year CSE", "2nd Year Mechanical", "2nd Year Civil",
    "Engineering 4th Year"
  ],
  "MPSC / UPSC Foundation": ["MPSC", "UPSC Foundation"],
  "Police Bharti": ["NDA - National Defence Academy"],
  "SSC": ["SSC CGL", "SSC CHSL"]
};

async function linkCourses() {
  try {
    const allCourses = await Course.find({});

    for (const [groupTitle, courseTitles] of Object.entries(courseMappings)) {
      const matchingCourses = allCourses.filter(c => courseTitles.includes(c.title));

      // ✅ Add debug here
      if (groupTitle === "Engineering") {
        console.log("Matched Engineering course titles:", matchingCourses.map(c => c.title));
        if (matchingCourses.length !== courseTitles.length) {
          console.warn("⚠️ Not all expected courses matched for Engineering!");
          console.warn("Expected:", courseTitles);
          console.warn("Found:", matchingCourses.map(c => c.title));
        }
      }

      const courseIds = matchingCourses.map(c => c._id);

      const result = await CourseDetail.findOneAndUpdate(
        { title: groupTitle },
        { $set: { courses: courseIds } },
        { new: true }
      );

      if (result) {
        console.log(`✅ Updated "${groupTitle}" with ${courseIds.length} courses`);
      } else {
        console.warn(`⚠️  CourseDetail "${groupTitle}" not found`);
      }
    }

    console.log("🎉 Linking complete!");
    mongoose.disconnect();
  } catch (error) {
    console.error("❌ Error updating course details:", error);
  }
}

linkCourses();

