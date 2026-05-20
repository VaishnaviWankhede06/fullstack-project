// const mongoose = require('mongoose');

// const courseSchema = new mongoose.Schema(
//   {
//   title: { type: String, required: true },             
//   slug: { type: String, required: true},
//   image: { type: String },                             
//   shortDescription: { type: String },                  
//   fullDescription: { type: String },                   
//   ageGroup: { type: String },                          
//   subjects: [String],                                  
//   schedule: { type: String },                          
//   duration: { type: String },                          
                  
//   isFeatured: { type: Boolean },       
// }, {
//   timestamps: true
// }
// );



// const courseDetailSchema = new mongoose.Schema({
//     title:{type:String, required:true},
//     slug:{type:String, required:true, unique:true},
//     category:String,
//     shortDescription: String,
//     fullDescription: String,
//     image: String,
//     duration: String,
//     schedule: String,
//     ageGroup: String,
//   subjects: [String],
//   facilities: [String],
//   courses: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Course' }], 
// }, { timestamps: true }
// );

// const Course = mongoose.model("Course" ,courseSchema ,'courseData');
// const CourseDetail = mongoose.model("CourseDetail",courseDetailSchema);

// module.exports = {Course, CourseDetail}




const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema(
  {
  title: { type: String, required: true },             
  image: { type: String },                             
  shortDescription: { type: String },                  
  fullDescription: { type: String }, 
  category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },   
  subjects: [{ type: mongoose.Schema.Types.ObjectId, ref: "Subject" }], 
  price: { type: Number },                                                           
  duration: { type: String },                          
  facilities: [String],  
  startDate: Date,
  endDate: Date,
  certificateAvailable: { type: Boolean, default: false },
  status: { type: String, enum: ["active","inactive"], default: "active" },           
  isFeatured: { type: Boolean },       
}, {
  timestamps: true
}
);








  const Course = mongoose.model("Course" ,courseSchema );
// const CourseDetail = mongoose.model("CourseDetail",courseDetailSchema);

 module.exports = {Course, }