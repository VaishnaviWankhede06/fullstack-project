const mongoose = require("mongoose");
const { CourseDetail } = require("../models/Course");
const dotenv = require("dotenv");
dotenv.config();

const coursedetail = [
  // 🧒 Pre-primary & Primary
  {
    title: "Nursery to UKG",
    slug: "nursery-ukg",
    category: "Pre-primary",
    image:
      "/Images/courses/61.jpg",
    shortDescription: "Early childhood development classes",
    fullDescription:
      "A joyful and playful learning environment for toddlers focused on stories, music, colors, and motor skills.",
    duration: "2 Years",
    schedule: "Mon-Fri, 9:00 AM - 12:00 PM",
    ageGroup: "3 to 6 years",
    subjects: ["Rhymes", "Alphabets", "Numbers", "Drawing", "Games"],
    facilities: ["Smart Class", "Play Area", "Activity Corner"],
    isFeatured: true,
  },
  {
    title: "1st to 4th Standard",
    slug: "1st-4th",
    category: "Primary",
    image:
      "/Images/courses/62.jpg",
    shortDescription: "Concept-building for young learners",
    fullDescription:
      "Focuses on foundational subjects like Math, English, and EVS with worksheets, games, and creativity.",
    duration: "4 Years",
    schedule: "Mon-Fri, 9:00 AM - 1:00 PM",
    ageGroup: "6 to 9 years",
    subjects: ["English", "Math", "EVS", "Hindi", "Drawing"],
    facilities: ["Smart Class", "Drawing Room", "Quiz Activities"],
    isFeatured: false,
  },
  {
    title: "5th to 7th Standard",
    slug: "5th-7th",
    category: "Middle School",
    image:
      "/Images/courses/63.jpg",
    shortDescription: "Preparation for middle school",
    fullDescription:
      "Strengthens concepts in Science and Math, encourages participation in Olympiads and critical thinking.",
    duration: "3 Years",
    schedule: "Mon-Sat, 9:00 AM - 2:00 PM",
    ageGroup: "10 to 13 years",
    subjects: ["Math", "Science", "English", "Social Studies"],
    facilities: ["Olympiad Training", "Science Lab Access"],
    isFeatured: false,
  },
  {
    title: "8th to 10th State/CBSE",
    slug: "8th-10th",
    category: "Secondary",
    image:
      "/Images/courses/64.jpg",
    shortDescription: "Board-focused preparation",
    fullDescription:
      "Covers complete syllabus with frequent tests, model papers, and doubt-clearing sessions.",
    duration: "3 Years",
    schedule: "Mon–Sat, 8:00 AM – 2:00 PM",
    ageGroup: "13 to 16 years",
    subjects: ["Physics", "Chemistry", "Math", "Biology", "English", "SST"],
    facilities: ["Test Series", "Smart Boards", "Doubt Clearing"],
    isFeatured: true,
  },

  // 🧪 11th & 12th All Streams
  {
    title: "11th / 12th Science (PCM/PCB)",
    slug: "11th-12th-science",
    category: "Science",
    image:
      "/Images/courses/65.jpg",
    shortDescription:
      "Subject-wise support with practicals, Board + Entrance (JEE/NEET)",
    fullDescription:
      "Covers Physics, Chemistry, and Math/Biology with focus on concepts, problem-solving and lab work.Advanced preparation with crash courses, full syllabus coverage, and test series for boards + entrance.",
    duration: "2 Year",
    schedule: "Mon–Sat, 7:00 AM – 6:00 PM",
    ageGroup: "16 to 18 years",
    subjects: ["Physics", "Chemistry", "Math", "Biology", "English"],
    facilities: [
      "Lab Practice",
      "Problem Solving Sessions",
      "Crash Course",
      "Test Series",
      "Online Backup",
    ],
    isFeatured: true,
  },
  // {
  //   title: "12th Science (PCM/PCB)",
  //   slug: "11th-12th-science",
  //   category: "Science",
  //   image: "https://cdn.pixabay.com/photo/2017/01/31/18/05/chemistry-2026005_1280.jpg",
  //   shortDescription: "Board + Entrance (JEE/NEET)",
  //   fullDescription: "Advanced preparation with crash courses, full syllabus coverage, and test series for boards + entrance.",
  //   duration: "1 Year",
  //   schedule: "Mon–Sun, 7:00 AM – 4:00 PM",
  //   ageGroup: "17 to 18 years",
  //   subjects: ["Physics", "Chemistry", "Math/Biology", "English"],
  //   facilities: ["Crash Course", "Test Series", "Online Backup"],
  //   isFeatured: true
  // },
  {
    title: "11th / 12th Commerce",
    slug: "11th-12th-commerce",
    category: "Commerce",
    image:
      "/Images/courses/66.jpg",
    shortDescription: "Foundation of business subjects, Exam-targeted teaching",
    fullDescription:
      "Teaches core commerce subjects like Accounts, Business Studies and Economics.Intensive sessions with past paper practice, accounting clarity, and revision sessions.",
    duration: "2 Year",
    schedule: "Mon–Fri, 10:00 AM – 6:00 PM",
    ageGroup: "16 to 18 years",
    subjects: ["Accounts", "Economics", "Business Studies", "Math"],
    facilities: [
      "Case Studies",
      "Assignments",
      "Revision Batches",
      "MCQ Practice",
    ],
    isFeatured: false,
  },
  // {
  //   title: "12th Commerce",
  //   slug: "12th-commerce",
  //   category: "Commerce",
  //   image: "https://cdn.pixabay.com/photo/2018/03/01/14/43/calculator-3199830_1280.jpg",
  //   shortDescription: "Exam-targeted teaching",
  //   fullDescription: "Intensive sessions with past paper practice, accounting clarity, and revision sessions.",
  //   duration: "1 Year",
  //   schedule: "Mon–Sat, 10:00 AM – 2:00 PM",
  //   ageGroup: "17 to 18 years",
  //   subjects: ["Accounts", "Economics", "Math", "BS"],
  //   facilities: ["Revision Batches", "MCQ Practice"],
  //   isFeatured: false
  // },
  {
    title: "11th / 12th Arts",
    slug: "11th-12th-arts",
    category: "Arts",
    image:
      "/Images/courses/67.jpg",
    shortDescription: "Introduction to humanities,Final year preparation",
    fullDescription:
      "Covers sociology, history, and political science with optional psychology and languages.Detailed syllabus, exam practice, and writing guidance for board success.",
    duration: "2 Year",
    schedule: "Mon–Fri, 10:00 AM – 2:00 PM",
    ageGroup: "16 to 18 years",
    subjects: ["Sociology", "History", "Political Science", "Psychology", "History", "Geography", "English"],
    facilities: ["Group Discussions", "Field Assignments","Writing Practice", "Peer Learning"],
    isFeatured: false,
  },
  // {
  //   title: "12th Arts",
  //   slug: "12th-arts",
  //   category: "Arts",
  //   image:
  //     "https://cdn.pixabay.com/photo/2017/10/10/21/47/book-2834540_1280.jpg",
  //   shortDescription: "Final year preparation",
  //   fullDescription:
  //     "Detailed syllabus, exam practice, and writing guidance for board success.",
  //   duration: "1 Year",
  //   schedule: "Mon–Sat, 10:00 AM – 2:00 PM",
  //   ageGroup: "17 to 18 years",
  //   subjects: ["Psychology", "History", "Geography", "English"],
  //   facilities: ["Writing Practice", "Peer Learning"],
  //   isFeatured: false,
  // },

  // 🏆 Entrance & Competitive
  {
    title: "JEE (Mains + Advanced)",
    slug: "jee",
    category: "Engineering Entrance",
    image:"/Images/courses/68.jpg",
    shortDescription: "Math + Physics + Chemistry",
    fullDescription:
      "Extensive IIT-JEE coaching with conceptual understanding and full mock tests.",
    duration: "1 or 2 Years",
    schedule: "Daily, 7:00 AM – 4:00 PM",
    ageGroup: "16+",
    subjects: ["Physics", "Chemistry", "Math"],
    facilities: ["Online Portal", "Doubt Clearing", "Tests"],
    isFeatured: true,
  },
  {
    title: "NEET",
    slug: "neet",
    category: "Medical Entrance",
    image: "/Images/courses/69.jpg",
    shortDescription: "Full NEET syllabus",
    fullDescription:
      "Comprehensive NEET training with bio-focus, practicals, and NEET-type test practice.",
    duration: "1 or 2 Years",
    schedule: "Mon–Sun, 8:00 AM – 6:00 PM",
    ageGroup: "16+",
    subjects: ["Biology", "Physics", "Chemistry"],
    facilities: ["NEET Test Series", "Study Notes"],
    isFeatured: true,
  },
  {
    title: "MHT-CET",
    slug: "mht-cet",
    category: "State Entrance",
    image:
      "/Images/courses/70.jpg",
    shortDescription: "Crash and full courses",
    fullDescription:
      "Preparation for Maharashtra CET with full subject coverage and test series.",
    duration: "3-6 Months",
    schedule: "Mon–Sat, 9:00 AM – 2:00 PM",
    ageGroup: "16+",
    subjects: ["PCM", "PCB", "English"],
    facilities: ["Crash Course", "MCQs", "Online Access"],
    isFeatured: false,
  },
  // {
  //   title: "CUET (UG)",
  //   slug: "cuet",
  //   category: "UG Entrance",
  //   image:
  //     "https://cdn.pixabay.com/photo/2015/01/08/18/29/student-593333_1280.jpg",
  //   shortDescription: "Central University Exam",
  //   fullDescription:
  //     "Helps you crack CUET with focus on aptitude, reasoning, and domain-specific tests.",
  //   duration: "6 Months",
  //   schedule: "Mon–Sat, 11:00 AM – 2:00 PM",
  //   ageGroup: "17+",
  //   subjects: ["English", "Quant", "Reasoning", "GS"],
  //   facilities: ["Mock Tests", "CUET Tracker"],
  //   isFeatured: false,
  // },

  // 🎓 Graduation & Polytechnic
  {
    title: "Polytechnic ",
    slug: "polytechnic",
    category: "Diploma",
    image:
      "/Images/courses/71.jpg",
    shortDescription: "Engineering diploma support",
    fullDescription:
      "Covers basic engineering subjects for first-year diploma students in Maharashtra & AICTE curriculum.",
    duration: "1 Year",
    schedule: "Mon–Sat, 8:00 AM – 1:00 PM",
    ageGroup: "18+",
    subjects: ["Mechanics", "Math", "Physics", "ED",'etc'],
    facilities: ["Practical Labs", "Assignments"],
    isFeatured: false,
  },
  {
    title: "Engineering ",
    slug: "engineering",
    category: "Engineering",
    image:
      "/Images/courses/72.jpg",
    shortDescription: "First year BE/BTech support",
    fullDescription:
      "Helps engineering students clear their first year with subject guidance and project mentorship.",
    duration: "1 Year",
    schedule: "Mon–Fri, 10:00 AM – 3:00 PM",
    ageGroup: "18+",
    subjects: ["Maths I/II", "Physics", "C Programming",'etc'],
    facilities: ["Doubt Sessions", "Mini Project Help"],
    isFeatured: false,
  },
  // {
  //   title: "Graduation B.Sc / B.Com",
  //   slug: "graduation",
  //   category: "Graduation",
  //   image:
  //     "https://cdn.pixabay.com/photo/2015/09/18/18/20/classroom-944474_1280.jpg",
  //   shortDescription: "University exam coaching",
  //   fullDescription:
  //     "Academic support in science & commerce subjects for university level exams.",
  //   duration: "3 Years",
  //   schedule: "Mon-Fri, 4:00 PM - 6:00 PM",
  //   ageGroup: "18 to 21 years",
  //   subjects: ["Maths", "Accounts", "Statistics", "Economics"],
  //   facilities: ["University Papers", "Doubt Corner"],
  //   isFeatured: false,
  // },

  // ⚖️ Competitive Exams
  {
    title: "MPSC / UPSC Foundation",
    slug: "mpsc",
    category: "Competitive Exams",
    image:
      "/Images/courses/73.jpg",
    shortDescription: "Civil services preparation",
    fullDescription:
      "Covers GS, Polity, History, and CSAT for competitive exams in Marathi & English medium.",
    duration: "1 Year",
    schedule: "Mon-Sat, 10:00 AM - 3:00 PM",
    ageGroup: "18+",
    subjects: ["History", "Polity", "Geography", "CSAT"],
    facilities: ["MCQs", "Marathi-English Notes"],
    isFeatured: false,
  },
  {
    title: " SSC",
    slug: "ssc",
    category: "Competitive Exams",
    image:
      "/Images/courses/74.jpg",
    shortDescription: "Government job prep",
    fullDescription:
      "Focused batch for Bank PO, SSC CGL, CHSL with quant, reasoning, English & mock practice.",
    duration: "6 Months",
    schedule: "Mon–Sat, 9:00 AM – 12:00 PM",
    ageGroup: "18+",
    subjects: ["Reasoning", "Quant", "English", "GS"],
    facilities: ["Mock Tests", "PDF Notes"],
    isFeatured: true,
  },
  {
  title: "Police Bharti",
  slug: "police",
  category: "Competitive Exams",
  image:
    "/Images/courses/75.jpg",
  shortDescription: "Prepare for Maharashtra Police recruitment",
  fullDescription:
    "Comprehensive coaching for Maharashtra Police Bharti exam including physical training, GK, reasoning, and law basics.",
  duration: "4 Months",
  schedule: "Mon–Sat, 7:00 AM – 11:00 AM",
  ageGroup: "18–28 years",
  subjects: ["GK", "Reasoning", "Law Basics", "Marathi"],
  facilities: ["Physical Training", "Mock Tests", "PDF Notes"],
  isFeatured: true,
}

];

mongoose.connect(process.env.MONGO_URI).then(async () => {
  await CourseDetail.deleteMany();
  await CourseDetail.insertMany(coursedetail);
  console.log("Course details data seeded");
  process.exit();
});
