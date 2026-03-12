const express = require("express");
const router = express.Router();

const {
  getAllCourses,
  getFeaturedCourses,
  getCourseById,
  getCourseBySlug,
  createCourse,
  updateCourse,
  deleteCourse,
  getAllcourseDetails,
  getCoursesBySlug,
  createCourseDetail,
  searchCourses,
  DeleteCourseDetal,
  updateCourseDetal
} = require("../controllers/courseController.js");


//course details routes
router.get('/slug/:slug', getCoursesBySlug);
router.get("/details",getAllcourseDetails);
router.get("/details/:slug",getCourseBySlug);
router.post("/details",createCourseDetail);
router.delete('/details/:id',DeleteCourseDetal);
router.put("/details/:id",updateCourseDetal);
//courses routes 
router.get('/search', searchCourses);
router.get("/", getAllCourses);
router.get("/featured", getFeaturedCourses);
router.get("/:id",getCourseById);
router.post("/", createCourse);
router.put("/:id",updateCourse);
router.delete("/:id",deleteCourse);




module.exports = router;
