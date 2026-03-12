const {Course , CourseDetail} = require('../models/Course');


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

//get slug courses
exports.getCoursesBySlug = async (req, res) => {
  try {

    // Use .find to return multiple documents with the same slug
    const courses = await Course.find({ slug: req.params.slug });

    if (!courses || courses.length === 0) {
      return res.status(404).json({ message: 'Courses not found' });
    }

    res.status(200).json(courses);
  } catch (error) {
    console.error("Error fetching courses:", error.message);
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};


//get all cources 
exports.getAllCourses = async (req , res) =>{
   try{
    
     const courses = await Course.find();
    res.status(200).json(courses);
   } catch(error){
    res.status(500).json({message:"Server error", error})
   }
};


//get only featured cources
exports.getFeaturedCourses = async (req , res) => {
    try{
    const courses = await Course.find({isFeatured:true})
    res.status(200).json(courses)
    } catch(error){
        res.status(500).json({ message: "Server error", error });
    }
};


//get single course by id
exports.getCourseById = async (req , res) =>{
    try{
        const course = await Course.findById(req.params.id);
        if(!course) return res.status(404).json({message: "Course not found"});
        res.status(200).json(course);
    } catch(error){
        res.status(500).json({ message: "Server error", error });
    }
};

//post - create a new course
exports.createCourse = async (req , res) => {
    try{
        const newCourse = new Course(req.body);
        const savedCourse = await newCourse.save();
        res.status(200).json(savedCourse);
    } catch(error){
        res.status(400).json({ message: "Invalid data", error })
    }
};

//put - update a course
exports.updateCourse = async (req ,res) => {
    try{
        const updated = await Course.findByIdAndUpdate(req.params.id, req.body, {
                new:true,  
        });
        if(!updated) return res.status(400).json({message: "Course not found" });
        res.status(200).json(updated);
    } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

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

/////////////////////////////////////////////////////////////////////////////////////////////////////////////


//get all course details 
exports.getAllcourseDetails = async (req , res) =>{
    try{
        const data = await CourseDetail.find();
        res.status(200).json(data);
    } catch(error){
    res.status(500).json({message:"Server error", error})
   }
};

//get CourseBySlug 
exports.getCourseBySlug = async (req , res) =>{
 
         const course = await CourseDetail.findOne({slug:req.params.slug});
         if(!course) return res.status(404).json({ message: "Not found" });
         res.json(course);
   
};

//create course details 
exports.createCourseDetail = async (req , res) =>{
    const newCourse = new CourseDetail(req.body);
    const saved =await newCourse.save();
    res.status(200).json(saved);
};

exports.DeleteCourseDetal = async (req , res) => {
 try{
   const deleted = await CourseDetail.findByIdAndDelete(req.params.id);
   if(!deleted) return res.status(404).json({ message: "Course not found" });
   res.status(200).json({ message: "Course deleted successfully" });
 }catch(error){
     res.status(500).json({ message: "Server error", error });
 }

};

exports.updateCourseDetal = async (req , res) => {
  try{
    const updated = await CourseDetail.findByIdAndUpdate(req.params.id , req.body,{
      new:true,
    });
    if(!updated) return res.status(404).json({message: "Course not found" });
    res.status(200).json(updated);
  }catch(error){
    res.status(500).json({ message: "Server error", error });
  }
};