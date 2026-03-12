const Testimonials = require('../models/Testimonial');
const mongoose = require("mongoose");
const dotenv = require('dotenv');

dotenv.config();

const testimonials = [
  {
    "name": "Ritika Sharma",
    "quote": "This institute helped me crack NEET with a great rank!",
    "photo": "/Images/ritika.jpg"
  },
  {
    "name": "Aman Verma",
    "quote": "JEE Advanced preparation was smooth and focused. Highly recommended!",
    "photo": "/Images/aman.jpg"
  },
  {
    "name": "Sneha Patil",
    "quote": "I was in 12th Science and my concepts became crystal clear thanks to the teachers.",
    "photo": "/Images/sneha.jpg"
  },
  {
    "name": "Rahul Joshi",
    "quote": "The test series for MHT-CET was exactly like the real exam. Loved the analysis reports!",
    "photo": "/Images/rahul.jpg"
  },
  {
    "name": "Meena Kale",
    "quote": "As a parent, I was very satisfied with the 8th–10th coaching for my son. Great improvement.",
    "photo": "/Images/meena.jpg"
  },
  {
    "name": "Faizan Khan",
    "quote": "I cleared Polytechnic entrance with ease. Thank you for the constant guidance.",
    "photo": "/Images/faizan.jpg"
  },
  {
    "name": "Nisha Sawant",
    "quote": "The foundation course for 9th standard was so strong that I scored 95% in SSC boards.",
    "photo": "/Images/nisha.jpg"
  },
  {
    "name": "Karan Deshmukh",
    "quote": "Very helpful staff and clean environment. JEE coaching was on point.",
    "photo": "/Images/karan.jpg"
  },
  {
    "name": "Priya Gaikwad",
    "quote": "MPSC foundation batch was excellent. Notes and lectures were top quality.",
    "photo": "/Images/priya.jpg"
  },
  {
    "name": "Dev Anand",
    "quote": "12th Commerce teachers are amazing. Practical concepts were taught so well.",
    "photo": "/Images/dev.jpg"
  },
  {
    "name": "Shruti Rane",
    "quote": "Interactive classes and doubt clearing sessions made me confident in NEET prep.",
    "photo": "/Images/shruti.jpg"
  }
]

mongoose
       .connect(process.env.MONGO_URI)
       .then( async () => {
        await Testimonials.deleteMany();
        await Testimonials.insertMany(testimonials);
        console.log("Testimonials data seeded");
        process.exit();
       })
       .catch((err) => console.error(err));