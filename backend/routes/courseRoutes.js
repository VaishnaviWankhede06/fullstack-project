const express = require("express");
const router = express.Router();

const {
  getAllCourses,
  getFeaturedCourses,
  getCourseById,
  getCoursesByCategory,
  createCourse,
  updateCourse,
  deleteCourse,
  searchCourses,

} = require("../controllers/courseController.js");


const multer = require("multer");

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

//course details routes

// router.get("/details",getAllcourseDetails);
// router.get("/details/:slug",getCourseBySlug);
// router.post("/details",createCourseDetail);
// router.delete('/details/:id',DeleteCourseDetal);
// router.put("/details/:id",updateCourseDetal);
//courses routes 
router.get('/search', searchCourses);
router.get("/", getAllCourses);
router.get("/featured", getFeaturedCourses);
router.get("/category/:categoryId", getCoursesByCategory);
router.get("/:id",getCourseById);
router.post("/", upload.single("image"), createCourse);
router.put("/:id", upload.single("image"), updateCourse);
router.delete("/:id",deleteCourse);




module.exports = router;
