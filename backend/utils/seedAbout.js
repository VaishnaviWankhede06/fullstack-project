const mongoose = require('mongoose');
const About = require('../models/About');
const dotenv = require('dotenv');

dotenv.config();

const about = [
    {
  name: "SkillOrbit Training Institute",
  location: "Shedegaon, Chimur, Maharashtra",
  description: "A top coaching center for NEET, JEE, and foundational education from Nursery to 12th.",
  services: [
    "NEET Coaching",
    "JEE Preparation",
    "11th–12th Science & Commerce",
    "Nursery to 10th Foundation",
    "Polytechnic & Engineering",
    "MPSC, SSC & Competitive Exams",
    "Graduation B.Sc / B.Com Coaching"
  ],
  image: "/Images/About.jpg",
  mission:"At SkillOrbit Training Institute, our mission is to bridge the education gap between rural and urban India by delivering high-quality, affordable, and accessible learning. We aim to nurture young minds from Nursery to Competitive Exams with a strong academic foundation, moral values, and practical skills that empower them to achieve their full potential.Through expert faculty, structured curriculum, regular assessments, and one-on-one mentorship, we ensure that every student — whether preparing for NEET, JEE, MPSC, or foundation classes — receives the support they need to succeed confidently in academics and life.",
  image1: "/Images/About1.jpg",
  vision: [
  "To become India’s most trusted and accessible offline learning platform.",
  "To bridge the rural-urban education divide.",
  "To nurture confident, skilled, and ethical students.",
  "To offer career-focused learning from school to competitive exams.",
  "To guide students from their first step to professional success through mentorship."
],
image2:"/Images/About2.jpg"
}

]

mongoose
        .connect(process.env.MONGO_URI)
        .then( async ()=>{
            await About.deleteMany();
            await About.insertMany(about);
            console.log('About data seeded');
            process.exit();
        })
        .catch((err) => console.error(err));
