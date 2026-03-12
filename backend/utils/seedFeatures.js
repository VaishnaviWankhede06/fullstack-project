const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Feature = require("../models/Feature");

dotenv.config();

const features = [
  {
    image: "/Images/teacher.jpg",
    title: "Experienced Faculty",
    description: "Our mentors have 10+ years of offline coaching experience.",
  },
  {
    image: "/Images/book.png",
    title: "Wide Range of Courses",
    description: "From Nursery to NEET, we cover all academic levels.",
  },
  {
    image: "/Images/institute.png",
    title: "Offline Classroom Setup",
    description: "Interactive, in-person teaching in fully equipped classrooms.",
  },
  {
    image: "/Images/medal.jpg",
    title: "Results & Achievements",
    description: "Consistent top ranks in boards, JEE, and NEET.",
  },
  {
    image: "/Images/time.jpg",
    title: "Multiple Batches & Timings",
    description: "Flexible schedules to match student needs.",
  },
  {
    image:"/Images/personalAttention.png",
    title:"Personalised Attention",
    description:"Customized academic support to match each student’s learning style and goals.",
  },
  {
    image:"/Images/reasonableFee.png",
    title:"Reasonable Fees",
    description:"Top-tier education made affordable for every family.",
  },
  {
    image:"/Images/progressMeetings.png",
    title:"Progress Meetings",
    description:"Stay informed with consistent progress reviews and feedback.",
  },
];

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    await Feature.deleteMany();
    await Feature.insertMany(features);
    console.log(" Feature data seeded");
    process.exit();
  })
  .catch((err) => console.error(err));