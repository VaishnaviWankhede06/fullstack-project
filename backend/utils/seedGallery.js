const mongoose = require("mongoose");
const Gallery = require('../models/Gallery')
const dotenv = require('dotenv');

dotenv.config();
const gallery = [
  {
    "url": "/Images/classroom1.jpg",
    "caption": "Physics Lab Activity"
  },
  {
    "url": "/Images/classroom2.jpg",
    "caption": "Chemistry Practical - Acid-Base Titration"
  },
  {
    "url": "/Images/students-reading.jpg",
    "caption": "Students Preparing for NEET in Library"
  },
  {
    "url": "/Images/computer-lab.jpg",
    "caption": "Computer Lab for Polytechnic Students"
  },
  {
    "url": "/Images/jee-batch.jpg",
    "caption": "JEE Batch Classroom Session"
  },
  {
    "url": "/Images/teacher-explaining.jpg",
    "caption": "Concept Explanation with Diagrams"
  },
  {
    "url": "/Images/result-celebration.jpg",
    "caption": "Topper Celebration - 12th Science Results"
  },
  {
    "url": "/Images/parent-meet.jpg",
    "caption": "Parent-Teacher Interaction Day"
  },
  {
    "url": "/Images/quiz-competition.jpg",
    "caption": "Intra-Institute Quiz Competition"
  },
  {
    "url": "/Images/ssc-foundation.jpg",
    "caption": "SSC Foundation Batch - 9th & 10th Students"
  },
  {
    "url": "/Images/mpsc-lecture.jpg",
    "caption": "MPSC Coaching - Guest Lecture"
  },
  {
    "url": "/Images/admission-crowd.jpg",
    "caption": "Admission Counselling Session"
  },
  {
    "url": "/Images/award-distribution.jpg",
    "caption": "Award Distribution Ceremony"
  },
  {
    "url": "/Images/class-group.jpg",
    "caption": "Class Group Photo - NEET Aspirants"
  },
  {
    "url": "/Images/study-material.jpg",
    "caption": "Institute Study Material Distribution"
  },
  {
    "url": "/Images/online-lecture.jpg",
    "caption": "Hybrid Mode Class - Online + Offline"
  },
  {
    "url": "/Images/workshop.jpg",
    "caption": "Engineering Entrance Workshop"
  }
]


mongoose
          .connect(process.env.MONGO_URI)
          .then(async ()=>{
            await Gallery.deleteMany();
            await Gallery.insertMany(gallery);
            console.log("Gallery data seeded");
            process.exit();
          }).catch((err) => console.error(err));