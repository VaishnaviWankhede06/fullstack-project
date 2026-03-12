const mongoose = require('mongoose');
const dotenv = require('dotenv');
const {Course} = require ('../models/Course');

dotenv.config();

const courses = [
     // nursary to ukg
    {
    title: "Nursery",
    slug: "nursery-ukg",
   // category: "School Level",
    image: "/Images/courses/1.jpg",
    shortDescription: "A playful start to learning with rhymes, colors, and motor skills.",
    fullDescription: "Nursery class focuses on social development, playful learning, and basic readiness for LKG. Activities include singing, dancing, storytelling, and motor skill development.",
    ageGroup: "2.5 - 3.5 years",
    subjects: ["Rhymes", "Colors", "Shapes", "Story Time"],
    schedule: "Mon to Fri, 9 AM - 12 PM",
    duration: "1 Year",
    facilities: ["Safe Campus", "Play Area", "Trained Teachers"],
    isFeatured: true
  },
    {
    title: "LKG (Lower Kindergarten)",
    slug: "nursery-ukg",
    image: "/Images/courses/2.jpg",
    shortDescription: "Introducing alphabets, numbers, and basic social skills.",
    fullDescription: "LKG develops foundational literacy and numeracy skills along with arts and crafts. The class prepares kids for UKG with regular routines and structured play.",
    ageGroup: "3.5 - 4.5 years",
    subjects: ["Alphabets", "Numbers", "Craft", "Phonics"],
    schedule: "Mon to Fri, 9 AM - 12 PM",
    duration: "1 Year",
    facilities: ["Smart Classes", "Activity Zones", "Interactive Sessions"],
    isFeatured: false
  },
   {
    title: "UKG (Upper Kindergarten)",
    slug: "nursery-ukg",
    image: "/Images/courses/3.jpg",
    shortDescription: "Builds reading, writing, and math basics for school readiness.",
    fullDescription: "UKG focuses on developing reading readiness, early math, basic writing skills, and routine discipline. Prepares students for formal schooling in Grade 1.",
    ageGroup: "4.5 - 5.5 years",
    subjects: ["Reading", "Math Basics", "Sentence Formation", "Drawing"],
    schedule: "Mon to Fri, 9 AM - 12 PM",
    duration: "1 Year",
    facilities: ["Well-equipped Classrooms", "Weekly Assessments", "Trained Staff"],
    isFeatured: false
  },

  //1 to 4
    {
    "title": "1st Standard",
    "slug": "1st-4th",
   // "category": "School Level",
    "image": "/Images/courses/4.jpg",
    "shortDescription": "Builds foundation in reading, writing, and basic arithmetic.",
    "fullDescription": "1st Standard helps students transition into formal schooling with a focus on language, basic math, and social interaction. Emphasis on classroom behavior and activity-based learning.",
    "ageGroup": "5.5 - 6.5 years",
    "subjects": ["English", "Math", "EVS", "Drawing"],
    "schedule": "Mon to Fri, 9 AM - 1 PM",
    "duration": "1 Year",
    "facilities": ["Activity-Based Learning", "Interactive Classrooms", "Safe Campus"],
    "isFeatured": false
  },
    {
    "title": "2nd Standard",
    "slug": "1st-4th",
   
    "image": "/Images/courses/5.jpg",
    "shortDescription": "Enhances comprehension and number sense with engaging activities.",
    "fullDescription": "2nd Standard continues academic progress with story reading, sentence formation, and applied math. Children learn to work independently and in groups.",
    "ageGroup": "6.5 - 7.5 years",
    "subjects": ["English", "Math", "EVS", "Craft"],
    "schedule": "Mon to Fri, 9 AM - 1 PM",
    "duration": "1 Year",
    "facilities": ["Group Activities", "Smart Teaching Tools", "Fun Worksheets"],
    "isFeatured": false
  },
    {
    "title": "3rd Standard",
    "slug": "1st-4th",
    
    "image": "/Images/courses/6.jpg",
    "shortDescription": "Improves academic confidence with projects and communication skills.",
    "fullDescription": "3rd Standard introduces light projects and research-based learning. Grammar and multiplication tables are covered, along with basic science experiments.",
    "ageGroup": "7.5 - 8.5 years",
    "subjects": ["English", "Math", "Science", "Social Studies"],
    "schedule": "Mon to Fri, 9 AM - 1 PM",
    "duration": "1 Year",
    "facilities": ["Library Access", "Science Kits", "Skill Development"],
    "isFeatured": false
  },
    {
    "title": "4th Standard",
    "slug": "1st-4th",
   
    "image": "/Images/courses/7.jpg",
    "shortDescription": "Strengthens subject knowledge and encourages analytical thinking.",
    "fullDescription": "4th Standard prepares students with logical thinking, essay writing, and advanced math topics. It introduces environmental responsibility and teamwork through classroom tasks.",
    "ageGroup": "8.5 - 9.5 years",
    "subjects": ["English", "Math", "Science", "Social Studies"],
    "schedule": "Mon to Fri, 9 AM - 1 PM",
    "duration": "1 Year",
    "facilities": ["Science Lab Access", "Computer Learning", "Educational Games"],
    "isFeatured": false
  },

  //5 to 7
    {
    "title": "5th Standard",
    "slug": "5th-7th",
   // "category": "School Level",
    "image": "/Images/courses/8.jpg",
    "shortDescription": "Lays groundwork for upper primary education with core subject depth.",
    "fullDescription": "5th Standard enhances comprehension in English, Math, and Science while introducing Social Studies and basic computer skills. Students start developing independent study habits.",
    "ageGroup": "9.5 - 10.5 years",
    "subjects": ["English", "Math", "Science", "Social Studies", "Computer Basics"],
    "schedule": "Mon to Fri, 8:30 AM - 1:30 PM",
    "duration": "1 Year",
    "facilities": ["Smart Classroom", "Computer Lab", "Library"],
    "isFeatured": false
  },
    {
    "title": "6th Standard",
    "slug": "5th-7th",
   
    "image": "/Images/courses/9.jpg",
    "shortDescription": "Introduces subject specialization and critical thinking.",
    "fullDescription": "In 6th Standard, students are introduced to more structured subjects such as History, Civics, and advanced Math concepts. Critical thinking and research-based projects begin.",
    "ageGroup": "10.5 - 11.5 years",
    "subjects": ["English", "Math", "Science", "History & Civics", "Geography", "Computers"],
    "schedule": "Mon to Fri, 8:30 AM - 1:30 PM",
    "duration": "1 Year",
    "facilities": ["Science Lab", "Project Work", "Digital Learning"],
    "isFeatured": false
  },
    {
    "title": "7th Standard",
    "slug": "5th-7th",
    
    "image": "/Images/courses/10.jpg",
    "shortDescription": "Prepares students for secondary level with advanced concepts.",
    "fullDescription": "7th Standard provides a deeper understanding of Science and Mathematics. Students engage in discussions, debates, and experiments to improve logic and communication.",
    "ageGroup": "11.5 - 12.5 years",
    "subjects": ["English", "Math", "Science", "History & Civics", "Geography", "Computers"],
    "schedule": "Mon to Fri, 8:30 AM - 1:30 PM",
    "duration": "1 Year",
    "facilities": ["Audio-Visual Learning", "Activity-Based Projects", "Lab Sessions"],
    "isFeatured": false
  },

  //8 to 10
    {
    "title": "8th Standard",
    "slug": "8th-10th",
   
    "image": "/Images/courses/11.jpg",
    "shortDescription": "Lays the academic base for high school with advanced topics.",
    "fullDescription": "8th Standard introduces students to deeper academic challenges and higher-order concepts in Math and Science. It encourages analytical thinking, reading comprehension, and basic lab work.",
    "ageGroup": "12.5 - 13.5 years",
    "subjects": ["English", "Math", "Science", "History", "Geography", "Computers"],
    "schedule": "Mon to Sat, 8 AM - 2 PM",
    "duration": "1 Year",
    "facilities": ["Science Labs", "Digital Learning", "Group Projects"],
    "isFeatured": false
  },
   {
    "title": "9th Standard",
    "slug": "8th-10th",
    
    "image": "/Images/courses/12.jpg",
    "shortDescription": "Prepares students for board-level subjects and concepts.",
    "fullDescription": "9th Standard bridges the gap between middle school and board exams. Students dive deeper into Physics, Chemistry, and Biology separately, and focus on grammar, writing, and advanced Math.",
    "ageGroup": "13.5 - 14.5 years",
    "subjects": ["English", "Math", "Physics", "Chemistry", "Biology", "History", "Geography"],
    "schedule": "Mon to Sat, 8 AM - 2 PM",
    "duration": "1 Year",
    "facilities": ["Dedicated Labs", "Assignments & Tests", "Concept-Based Learning"],
    "isFeatured": false
  },
    {
    "title": "10th Standard",
    "slug": "8th-10th",
    
    "image": "/Images/courses/13.jpg",
    "shortDescription": "Board exam-focused curriculum with revision and mock tests.",
    "fullDescription": "10th Standard is a crucial academic year involving board preparation. Focus is given to conceptual clarity, solving previous papers, and time management through test series.",
    "ageGroup": "14.5 - 15.5 years",
    "subjects": ["English", "Math", "Physics", "Chemistry", "Biology", "Social Science"],
    "schedule": "Mon to Sat, 8 AM - 2 PM",
    "duration": "1 Year",
    "facilities": ["Mock Exams", "Exam Strategies", "Doubt-Solving Sessions"],
    "isFeatured": true
  },
       //11 12 science
  {
    "title": "11th Science",
    "slug": "11th-12th-science",
    //"category": "Junior College",
    "image": "/Images/courses/14.jpg",
    "shortDescription": "Covers Physics, Chemistry, Math/Biology along with board curriculum.",
    "fullDescription": "11th Science lays the foundation for JEE, NEET, and CET by introducing Physics, Chemistry, Math, and Biology. Practical knowledge and conceptual understanding are emphasized.",
    "ageGroup": "15.5 - 16.5 years",
    "subjects": ["Physics", "Chemistry", "Mathematics", "Biology", "English", "IT/CS"],
    "schedule": "Mon to Sat, 8 AM - 3 PM",
    "duration": "1 Year",
    "facilities": ["Labs", "Concept Coaching", "Board + Competitive Prep"],
    "isFeatured": false
  },
  {
    "title": "12th Science",
    "slug": "11th-12th-science",
   
    "image": "/Images/courses/15.jpg",
    "shortDescription": "Board and entrance exam focused year with mock tests and practice.",
    "fullDescription": "12th Science builds on 11th topics with exam-oriented preparation, board practicals, and continuous revision for JEE, NEET, or MHT-CET.",
    "ageGroup": "16.5 - 17.5 years",
    "subjects": ["Physics", "Chemistry", "Mathematics", "Biology", "English", "CS/IT"],
    "schedule": "Mon to Sat, 8 AM - 3 PM",
    "duration": "1 Year",
    "facilities": ["Test Series", "Doubt Solving", "Previous Year Practice"],
    "isFeatured": true
  },

  //11 12 commerse
  {
    "title": "11th Commerce",
    "slug": "11th-12th-commerce",
    
    "image": "/Images/courses/16.jpg",
    "shortDescription": "Introduces accountancy, economics, and business studies.",
    "fullDescription": "11th Commerce helps students build financial literacy with subjects like Bookkeeping, Economics, and Organization of Commerce.",
    "ageGroup": "15.5 - 16.5 years",
    "subjects": ["Accountancy", "Economics", "Business Studies", "English", "Math", "IT"],
    "schedule": "Mon to Sat, 8 AM - 3 PM",
    "duration": "1 Year",
    "facilities": ["Practical Assignments", "Commerce Labs", "Financial Workshops"],
    "isFeatured": false
  },
  {
    "title": "12th Commerce",
    "slug": "11th-12th-commerce",
   
    
    "image": "/Images/courses/17.jpg",
    "shortDescription": "Prepares students for board exams and commerce careers.",
    "fullDescription": "12th Commerce focuses on account management, business law, and economic understanding. It prepares students for B.Com, CA, CS, and entrance tests.",
    "ageGroup": "16.5 - 17.5 years",
    "subjects": ["Accountancy", "Economics", "OCM", "Math/Secretarial Practice", "English"],
    "schedule": "Mon to Sat, 8 AM - 3 PM",
    "duration": "1 Year",
    "facilities": ["Board Prep", "Career Guidance", "Workshops"],
    "isFeatured": false
  },
  //11 12 art
  {
    "title": "11th Arts",
    "slug": "11th-12th-arts",
   
    
    "image": "/Images/courses/18.jpg",
    "shortDescription": "Focus on languages, humanities, psychology, and political science.",
    "fullDescription": "11th Arts is designed for students interested in social sciences, history, and public administration. Emphasis is given on analytical and critical thinking.",
    "ageGroup": "15.5 - 16.5 years",
    "subjects": ["History", "Political Science", "Geography", "English", "Psychology", "Economics"],
    "schedule": "Mon to Sat, 8 AM - 3 PM",
    "duration": "1 Year",
    "facilities": ["Field Visits", "Seminars", "Creative Projects"],
    "isFeatured": false
  },
  {
    "title": "12th Arts",
    "slug": "11th-12th-arts",
    
    
    "image": "/Images/courses/19.jpg",
    "shortDescription": "Deepens knowledge in social sciences with exam focus.",
    "fullDescription": "12th Arts strengthens knowledge in political thought, history, and human psychology. Prepares for BA entrance, UPSC foundation, and other social science streams.",
    "ageGroup": "16.5 - 17.5 years",
    "subjects": ["History", "Political Science", "Psychology", "English", "Geography", "Economics"],
    "schedule": "Mon to Sat, 8 AM - 3 PM",
    "duration": "1 Year",
    "facilities": ["Board Prep", "Essay Training", "Research Projects"],
    "isFeatured": false
  },
  //jee
  {
    "title": "JEE (Mains + Advanced)",
    "slug": "jee",
    //"category": "Entrance Exams",
    "image": "/Images/courses/20.jpg",
    "shortDescription": "Engineering entrance exam training for IITs & NITs.",
    "fullDescription": "JEE preparation includes advanced problem solving, mock tests, time management, and personalized doubt clearing. Covers PCM in depth for Mains and Advanced.",
    "ageGroup": "16 - 18 years",
    "subjects": ["Physics", "Chemistry", "Mathematics"],
    "schedule": "Mon to Sat, 7 AM - 5 PM",
    "duration": "2 Years / 1 Year",
    "facilities": ["Test Series", "IIT Mentors", "DPP & Solutions"],
    "isFeatured": true
  },
  {
    "title": "JEE (Mains + Advanced) + 12th",
    "slug": "jee",
   
    
    "image": "/Images/courses/21.jpg",
    "shortDescription": "Engineering entrance exam training for IITs & NITs.",
    "fullDescription": "JEE preparation includes advanced problem solving, mock tests, time management, and personalized doubt clearing. Covers PCM in depth for Mains and Advanced.",
    "ageGroup": "16 - 18 years",
    "subjects": ["Physics", "Chemistry", "Mathematics"],
    "schedule": "Mon to Sat, 7 AM - 5 PM",
    "duration": "2 Years / 1 Year",
    "facilities": ["Test Series", "IIT Mentors", "DPP & Solutions"],
    "isFeatured": false
  },
  //neet
  {
    "title": "NEET",
    "slug": "neet",
   
    
    "image": "/Images/courses/22.jpg",
    "shortDescription": "Medical entrance coaching for MBBS, BDS, and allied fields.",
    "fullDescription": "NEET preparation includes full NCERT coverage, regular MCQ tests, mock exams, and previous year analysis. Concepts in PCB are emphasized with diagrams and tricks.",
    "ageGroup": "16 - 18 years",
    "subjects": ["Physics", "Chemistry", "Biology"],
    "schedule": "Mon to Sat, 7 AM - 5 PM",
    "duration": "2 Years / 1 Year",
    "facilities": ["AIIMS/NEET Tests", "Concept Videos", "Mentor Support"],
    "isFeatured": true
  },
   {
    "title": "NEET + 12th",
    "slug": "neet",
    
    
    "image": "/Images/courses/23.jpg",
    "shortDescription": "Medical entrance coaching for MBBS, BDS, and allied fields.",
    "fullDescription": "NEET preparation includes full NCERT coverage, regular MCQ tests, mock exams, and previous year analysis. Concepts in PCB are emphasized with diagrams and tricks.",
    "ageGroup": "16 - 18 years",
    "subjects": ["Physics", "Chemistry", "Biology","English", "IT/CS"],
    "schedule": "Mon to Sat, 7 AM - 5 PM",
    "duration": "2 Years ",
    "facilities": ["AIIMS/NEET Tests", "Concept Videos", "Mentor Support"],
    "isFeatured": false
  },
  //mhtcet
  {
    "title": "MHT-CET [PCM]",
    "slug": "mht-cet",
    
    
    "image": "/Images/courses/24.jpg",
    "shortDescription": "Maharashtra State-level engineering/pharmacy entrance prep.",
    "fullDescription": "MHT-CET training follows Maharashtra board syllabus with shortcut tricks, time-based practice, and online test platforms. PCM or PCB combinations available.",
    "ageGroup": "16 - 18 years",
    "subjects": ["Physics", "Chemistry", "Maths"],
    "schedule": "Mon to Sat, 7 AM - 5 PM",
    "duration": "2 Years / 1 Year",
    "facilities": ["Online CET Portal", "Model Papers", "Counselling Help"],
    "isFeatured": false
  },
  {
    "title": "MHT-CET [PCB]",
    "slug": "mht-cet",
   
    
    "image": "/Images/courses/25.jpg",
    "shortDescription": "Maharashtra State-level engineering/pharmacy entrance prep.",
    "fullDescription": "MHT-CET training follows Maharashtra board syllabus with shortcut tricks, time-based practice, and online test platforms. PCM or PCB combinations available.",
    "ageGroup": "16 - 18 years",
    "subjects": ["Physics", "Chemistry", "Biology"],
    "schedule": "Mon to Sat, 7 AM - 5 PM",
    "duration": "2 Years / 1 Year",
    "facilities": ["Online CET Portal", "Model Papers", "Counselling Help"],
    "isFeatured": false
  },
  //enginneering
  
  {
    "title": "1st Year CSE",
    "slug": "engineering",
    //"category": "Degree/Diploma",
    "image": "/Images/courses/26.jpg",
    "shortDescription": "Common foundation for all branches with basic programming.",
    "fullDescription": "The 1st year curriculum builds core fundamentals in math, physics, and basic programming. It lays the groundwork for all engineering disciplines with practical and theory sessions.",
    "ageGroup": "18 - 19 years",
    "subjects": ["Engineering Mathematics", "Engineering Physics", "Engineering Chemistry", "Basic Electrical & Electronics", "C Programming", "Engineering Graphics"],
    "schedule": "Mon to Sat, 9 AM - 4 PM",
    "duration": "1 Year",
    "facilities": ["Physics & Chemistry Labs", "Computer Lab", "Workshop Practice"],
    "isFeatured": false
  },
  {
    "title": "1st Year Mechanical",
    "slug": "engineering",
    
    
    "image": "/Images/courses/27.jpg",
    "shortDescription": "Introduction to mechanical tools and core science subjects.",
    "fullDescription": "1st Year Mechanical includes common core subjects along with introduction to engineering mechanics and workshop practices to develop hands-on skills.",
    "ageGroup": "18 - 19 years",
    "subjects": ["Engineering Mathematics", "Engineering Physics", "Engineering Mechanics", "Workshop Technology", "Engineering Drawing", "Environmental Science"],
    "schedule": "Mon to Sat, 9 AM - 4 PM",
    "duration": "1 Year",
    "facilities": ["Mechanical Workshop", "Physics Lab", "Drawing Hall"],
    "isFeatured": false
  },
  {
    "title": "1st Year Civil",
    "slug": "engineering",
    
    
    "image": "/Images/courses/28.jpg",
    "shortDescription": "Common engineering basics with early exposure to surveying.",
    "fullDescription": "Civil engineering students start with basic math, physics, and intro to surveying and environmental engineering. Lab work and plotting techniques are introduced early.",
    "ageGroup": "18 - 19 years",
    "subjects": ["Engineering Mathematics", "Engineering Mechanics", "Basic Surveying", "Engineering Drawing", "Physics", "Chemistry"],
    "schedule": "Mon to Sat, 9 AM - 4 PM",
    "duration": "1 Year",
    "facilities": ["Survey Lab", "Model Room", "Drawing Lab"],
    "isFeatured": false
  },
  {
    "title": "1st Year Electrical",
    "slug": "engineering",
   
    
    "image": "/Images/courses/29.jpg",
    "shortDescription": "Fundamentals in electrical and basic circuit analysis.",
    "fullDescription": "Students learn basic circuit theory, physics, and C programming. Lab sessions introduce basic electrical components and circuit board building.",
    "ageGroup": "18 - 19 years",
    "subjects": ["Engineering Mathematics", "Engineering Physics", "Basic Electrical Engineering", "Circuit Theory", "Engineering Graphics", "C Programming"],
    "schedule": "Mon to Sat, 9 AM - 4 PM",
    "duration": "1 Year",
    "facilities": ["Basic Electrical Lab", "Physics Lab", "Computer Lab"],
    "isFeatured": false
  },


  
  {
    "title": "2nd Year CSE",
    "slug": "engineering",
   
    
    "image": "/Images/courses/30.jpg",
    "shortDescription": "Introduction to core Computer Science concepts and coding.",
    "fullDescription": "In 2nd Year CSE, students learn data structures, OOP, database systems, and computer organization. Focus is on building logic and coding proficiency.",
    "ageGroup": "19 - 20 years",
    "subjects": ["Data Structures", "OOP in Java", "DBMS", "Computer Organization", "Engineering Math II"],
    "schedule": "Mon to Sat, 9 AM - 4 PM",
    "duration": "1 Year",
    "facilities": ["Coding Labs", "Hackathons", "Project Seminars"],
    "isFeatured": false
  },
  {
    "title": "2nd Year Mechanical",
    "slug": "engineering",
    
    
    "image": "/Images/courses/31.jpg",
    "shortDescription": "Core mechanical subjects and machine fundamentals.",
    "fullDescription": "This year focuses on thermodynamics, fluid mechanics, and mechanics of materials. Students also work on machine design and engineering drawing labs.",
    "ageGroup": "19 - 20 years",
    "subjects": ["Thermodynamics", "Fluid Mechanics", "SOM", "Engineering Drawing II", "Engineering Math II"],
    "schedule": "Mon to Sat, 9 AM - 4 PM",
    "duration": "1 Year",
    "facilities": ["Thermal Lab", "Material Testing Lab", "Design Studio"],
    "isFeatured": false
  },
  {
    "title": "2nd Year Civil",
    "slug": "engineering",
    
    
    "image": "/Images/courses/32.jpg",
    "shortDescription": "Soil, fluid, and structural mechanics fundamentals.",
    "fullDescription": "Students explore surveying, strength of materials, fluid and soil mechanics. Lab sessions include plotting, testing, and estimation practice.",
    "ageGroup": "19 - 20 years",
    "subjects": ["Surveying", "SOM", "Fluid Mechanics", "Soil Mechanics", "Engineering Math II"],
    "schedule": "Mon to Sat, 9 AM - 4 PM",
    "duration": "1 Year",
    "facilities": ["Survey Lab", "Concrete Lab", "Geotech Lab"],
    "isFeatured": false
  },
  {
    "title": "2nd Year Electrical",
    "slug": "engineering",
    
    
    "image": "/Images/courses/33.jpg",
    "shortDescription": "Electrical circuits, machines, and measurements begin.",
    "fullDescription": "This year includes network theory, DC machines, transformers, and electrical measurements. Students develop circuit analysis and practical wiring skills.",
    "ageGroup": "19 - 20 years",
    "subjects": ["Electrical Machines I", "Network Theory", "Measurements", "Power Systems I", "Engineering Math II"],
    "schedule": "Mon to Sat, 9 AM - 4 PM",
    "duration": "1 Year",
    "facilities": ["Machine Lab", "Measurement Lab", "Simulation Software"],
    "isFeatured": false
  },
  
  {
    "title": "3rd Year CSE",
    "slug": "engineering",
   
    
    "image": "/Images/courses/34.jpg",
    "shortDescription": "Advanced computer science with hands-on development.",
    "fullDescription": "In 3rd Year CSE, students dive into operating systems, networks, and software engineering. This year includes web development and real-world mini-projects.",
    "ageGroup": "20 - 21 years",
    "subjects": ["Operating Systems", "Computer Networks", "Web Development", "Software Engineering", "Mini Project"],
    "schedule": "Mon to Sat, 9 AM - 4 PM",
    "duration": "1 Year",
    "facilities": ["Project Labs", "Code Review Sessions", "Industry Mentors"],
    "isFeatured": false
  },
  {
    "title": "3rd Year Mechanical",
    "slug": "engineering",
   
    
    "image": "/Images/courses/35.jpg",
    "shortDescription": "Machine design and production techniques in focus.",
    "fullDescription": "Mechanical students study heat transfer, design of machine elements, CAD/CAM, and production tech. Workshops and practical projects are emphasized.",
    "ageGroup": "20 - 21 years",
    "subjects": ["Machine Design", "CAD/CAM", "Production Engineering", "Heat Transfer", "Mini Project"],
    "schedule": "Mon to Sat, 9 AM - 4 PM",
    "duration": "1 Year",
    "facilities": ["CAD Labs", "Prototyping", "Mechanical Workshops"],
    "isFeatured": false
  },
  {
    "title": "3rd Year Civil",
    "slug": "engineering",
   
    
    "image": "/Images/courses/36.jpg",
    "shortDescription": "Construction design and transport engineering foundation.",
    "fullDescription": "Students learn RCC and steel design, transportation and environmental engineering. Labs and site visits enhance practical exposure.",
    "ageGroup": "20 - 21 years",
    "subjects": ["RCC Design", "Steel Structures", "Transportation Engineering", "Environmental Engineering", "Mini Project"],
    "schedule": "Mon to Sat, 9 AM - 4 PM",
    "duration": "1 Year",
    "facilities": ["Design Studio", "Structural Lab", "Field Visits"],
    "isFeatured": false
  },
  {
    "title": "3rd Year Electrical",
    "slug": "engineering",
   
    
    "image": "/Images/courses/37.jpg",
    "shortDescription": "Power systems, electronics and automation core.",
    "fullDescription": "This year includes digital electronics, power electronics, and control systems. Projects and simulations help students understand real-time applications.",
    "ageGroup": "20 - 21 years",
    "subjects": ["Digital Electronics", "Power Electronics", "Control Systems", "Industrial Automation", "Mini Project"],
    "schedule": "Mon to Sat, 9 AM - 4 PM",
    "duration": "1 Year",
    "facilities": ["Simulation Labs", "Electronics Lab", "PLC Training"],
    "isFeatured": false
  },

  {
    "title": "4th Year CSE",
    "slug": "engineering",
   
    
    "image": "/Images/courses/38.jpg",
    "shortDescription": "Final year with capstone project and placement training.",
    "fullDescription": "Focus is on advanced technologies like AI/ML, cloud computing, and final year projects. Students also undergo soft skill and placement preparation sessions.",
    "ageGroup": "21 - 22 years",
    "subjects": ["AI & ML", "Cloud Computing", "Capstone Project", "Aptitude Training", "Soft Skills"],
    "schedule": "Mon to Sat, 9 AM - 4 PM",
    "duration": "1 Year",
    "facilities": ["Incubation Lab", "Placement Cell", "Mock Interviews"],
    "isFeatured": true
  },
  {
    "title": "4th Year Mechanical",
    "slug": "engineering",
    
    
    "image": "/Images/courses/39.jpg",
    "shortDescription": "Project work, internships, and industrial applications.",
    "fullDescription": "Students work on major projects and prepare for core job placements or GATE. Emphasis is on design, simulation, and automation technologies.",
    "ageGroup": "21 - 22 years",
    "subjects": ["Major Project", "Finite Element Analysis", "Industrial Training", "Production Planning", "Soft Skills"],
    "schedule": "Mon to Sat, 9 AM - 4 PM",
    "duration": "1 Year",
    "facilities": ["Automation Lab", "Simulation Tools", "Project Evaluation"],
    "isFeatured": false
  },
  {
    "title": "4th Year Civil",
    "slug": "engineering",
   
    
    "image": "/Images/courses/40.jpg",
    "shortDescription": "Construction management and environmental focus.",
    "fullDescription": "Final year includes a major project, environmental engineering, and training in construction management. Students also explore entrepreneurship and BIM tools.",
    "ageGroup": "21 - 22 years",
    "subjects": ["Major Project", "Environmental Engineering II", "Construction Management", "BIM", "Entrepreneurship"],
    "schedule": "Mon to Sat, 9 AM - 4 PM",
    "duration": "1 Year",
    "facilities": ["Site Simulation", "Industry Interaction", "Career Counseling"],
    "isFeatured": false
  },
  {
    "title": "4th Year Electrical",
    "slug": "engineering",
    
    
    "image": "/Images/courses/41.jpg",
    "shortDescription": "Smart grid, project development, and placements.",
    "fullDescription": "Students focus on smart grid systems, energy management, and power quality. The final year includes a full project and readiness for government or private sector roles.",
    "ageGroup": "21 - 22 years",
    "subjects": ["Major Project", "Smart Grid Technology", "Power Quality", "Energy Audit", "Soft Skills"],
    "schedule": "Mon to Sat, 9 AM - 4 PM",
    "duration": "1 Year",
    "facilities": ["Smart Grid Lab", "Power Lab", "Placement Training"],
    "isFeatured": false
  },
    //polytechnic
  {
    "title": "1st Year Polytechnic - Mechanical",
    "slug": "polytechnic",
    //"category": "Diploma",
    "image": "/Images/courses/42.jpg",
    "shortDescription": "Introduction to mechanical concepts and workshop practice.",
    "fullDescription": "The first year includes foundational courses in engineering sciences, workshop technology, and mechanical drawing to develop core practical skills.",
    "ageGroup": "15 - 16 years",
    "subjects": ["Engineering Math", "Engineering Physics", "Workshop Technology", "Engineering Drawing", "English Communication"],
    "schedule": "Mon to Sat, 9 AM - 3 PM",
    "duration": "1 Year",
    "facilities": ["Machine Workshop", "Drawing Lab", "Material Testing Lab"],
    "isFeatured": false
  },
  {
    "title": "2nd Year Polytechnic - Mechanical",
    "slug": "polytechnic",
    
    
    "image": "/Images/courses/43.jpg",
    "shortDescription": "Focus on thermal engineering and manufacturing.",
    "fullDescription": "Subjects include production, thermodynamics, and metrology. Emphasis on manufacturing processes and mechanical systems.",
    "ageGroup": "16 - 17 years",
    "subjects": ["Thermal Engineering", "Production Engineering", "Metrology", "Fluid Mechanics", "Strength of Materials"],
    "schedule": "Mon to Sat, 9 AM - 3 PM",
    "duration": "1 Year",
    "facilities": ["Thermal Lab", "Metrology Lab", "Foundry"],
    "isFeatured": false
  },
  {
    "title": "3rd Year Polytechnic - Mechanical",
    "slug": "polytechnic",
    
    
    "image": "/Images/courses/44.jpg",
    "shortDescription": "Project work and job-ready mechanical skills.",
    "fullDescription": "Includes final project, industrial management, and job-oriented modules to prepare for placement or further studies.",
    "ageGroup": "17 - 18 years",
    "subjects": ["Industrial Management", "CAD/CAM", "Automobile Engineering", "Major Project"],
    "schedule": "Mon to Sat, 9 AM - 3 PM",
    "duration": "1 Year",
    "facilities": ["Auto Lab", "CAD Lab", "Placement Support"],
    "isFeatured": false
  },
  {
    "title": "1st Year Polytechnic - Civil",
    "slug": "polytechnic",
   
    
    "image": "/Images/courses/45.jpg",
    "shortDescription": "Fundamentals of construction and engineering drawing.",
    "fullDescription": "Students learn the basics of civil engineering including surveying, drawing, and material science.",
    "ageGroup": "15 - 16 years",
    "subjects": ["Engineering Drawing", "Surveying I", "Building Materials", "Math", "English Communication"],
    "schedule": "Mon to Sat, 9 AM - 3 PM",
    "duration": "1 Year",
    "facilities": ["Survey Lab", "Model Room", "Drawing Lab"],
    "isFeatured": false
  },
  {
    "title": "2nd Year Polytechnic - Civil",
    "slug": "polytechnic",
    
    
    "image": "/Images/courses/46.jpg",
    "shortDescription": "Structural design and water resource engineering.",
    "fullDescription": "Focus on RCC, hydraulics, and estimation. Students learn to design and analyze civil structures.",
    "ageGroup": "16 - 17 years",
    "subjects": ["Hydraulics", "RCC Design", "Estimation and Costing", "Geotechnical Engineering"],
    "schedule": "Mon to Sat, 9 AM - 3 PM",
    "duration": "1 Year",
    "facilities": ["Hydraulics Lab", "Concrete Lab", "Survey Projects"],
    "isFeatured": false
  },
  {
    "title": "3rd Year Polytechnic - Civil",
    "slug": "polytechnic",
   
    
    "image": "/Images/courses/47.jpg",
    "shortDescription": "Major project, field training, and BIM exposure.",
    "fullDescription": "Final year focuses on construction project management, real-time field exposure, and BIM-based planning.",
    "ageGroup": "17 - 18 years",
    "subjects": ["Construction Management", "Transportation", "Environmental Engineering", "Project Work"],
    "schedule": "Mon to Sat, 9 AM - 3 PM",
    "duration": "1 Year",
    "facilities": ["Project Lab", "Site Visits", "BIM Software Training"],
    "isFeatured": false
  },
//mpcs


  {
    "title": "MPSC State Services (Rajyaseva)",
    "slug": "mpsc",
   // "category": "Competitive Exams",
    "image": "/Images/courses/48.jpg",
    "shortDescription": "Prepare for Maharashtra's top-level administrative posts under Rajyaseva.",
    "fullDescription": "This course targets MPSC Rajyaseva Prelims and Mains, focusing on subjects like Indian Polity, History, Geography, Economy, and Maharashtra-specific governance topics. Includes interview preparation.",
    "ageGroup": "18 - 35 years",
    "subjects": [
      "Polity & Constitution",
      "Maharashtra Administration",
      "History & Geography",
      "Economy & Budget",
      "Current Affairs",
      "Ethics & Governance"
    ],
    "schedule": "Mon to Sat, 8 AM - 2 PM",
    "duration": "12 Months",
    "facilities": [
      "Mock Tests",
      "Interview Guidance",
      "Printed Notes",
      "Study Hall Access"
    ],
    "isFeatured": true
  },
  {
    "title": "MPSC Group B Combine (PSI/STI/ASO)",
    "slug": "mpsc",
   
    "image": "/Images/courses/49.jpg",
    "shortDescription": "Target PSI, STI, and ASO posts under MPSC Group B exams.",
    "fullDescription": "Comprehensive preparation for Police Sub Inspector (PSI), State Tax Inspector (STI), and Assistant Section Officer (ASO) posts. Includes practice tests and physical training for PSI.",
    "ageGroup": "18 - 35 years",
    "subjects": [
      "General Knowledge",
      "Marathi & English Grammar",
      "Mental Ability",
      "Logical Reasoning",
      "Current Affairs",
      "Constitution & Laws"
    ],
    "schedule": "Mon to Sat, 9 AM - 1 PM",
    "duration": "10 Months",
    "facilities": [
      "Mock Exams",
      "Physical Test Practice (for PSI)",
      "Topic-Wise Doubt Solving",
      "Recorded Lectures"
    ],
    "isFeatured": false
  },
  {
    "title": "MPSC Group C (Clerk, Typist, Tax Assistant)",
    "slug": "mpsc",
    
    "image": "/Images/courses/50.jpg",
    "shortDescription": "Prepare for clerical and assistant-level MPSC posts.",
    "fullDescription": "Focus on Group C roles such as Clerk-Typist, Tax Assistant, and Industry Inspector. Covers typing practice, grammar, and reasoning.",
    "ageGroup": "18 - 35 years",
    "subjects": [
      "Marathi Grammar",
      "English Grammar",
      "Reasoning & Mental Ability",
      "General Knowledge",
      "Basic Computer Skills"
    ],
    "schedule": "Mon to Sat, 10 AM - 1 PM",
    "duration": "8 Months",
    "facilities": [
      "Typing Lab",
      "Mock Tests",
      "Interview Rounds",
      "Printed Notes"
    ],
    "isFeatured": false
  },
  {
    "title": "MPSC Engineering Services (Civil)",
    "slug": "mpsc",
    
    "image": "/Images/courses/51.jpg",
    "shortDescription": "Target engineering-based government posts in Civil discipline.",
    "fullDescription": "Covers civil engineering technical syllabus for MPSC Engineering Services Exam, along with general studies for prelims. Designed for diploma and degree holders.",
    "ageGroup": "18 - 35 years",
    "subjects": [
      "Strength of Materials",
      "Fluid Mechanics",
      "Building Materials",
      "Surveying",
      "Estimation & Costing",
      "General Studies (Prelims)"
    ],
    "schedule": "Mon to Sat, 8 AM - 12 PM",
    "duration": "10 Months",
    "facilities": [
      "Technical Practice Sessions",
      "Subject-wise Test Series",
      "Expert Faculty Doubt Sessions"
    ],
    "isFeatured": false
  },
  {
    "title": "MPSC Agriculture Services",
    "slug": "mpsc",
    
    "image": "/Images/courses/52.jpg",
    "shortDescription": "For agriculture officer posts under MPSC Agriculture Services.",
    "fullDescription": "Designed for B.Sc Agriculture students. Covers crop science, soil science, irrigation, and Maharashtra-specific agriculture policies. Includes mock interviews and field case studies.",
    "ageGroup": "18 - 35 years",
    "subjects": [
      "Agronomy",
      "Soil Science",
      "Horticulture",
      "Agro-economy",
      "Maharashtra Agriculture Schemes"
    ],
    "schedule": "Mon to Sat, 7 AM - 11 AM",
    "duration": "8 Months",
    "facilities": [
      "Field Visits",
      "Practical Problem Solving",
      "Interview Training"
    ],
    "isFeatured": false
  },
  //ssc
  {
    "title": "SSC CGL (Combined Graduate Level)",
    "slug": "ssc",
    // "category": "Competitive Exams",
    "examType": "Graduate Level",
    "image": "/Images/courses/53.jpg",
    "shortDescription": "Top-tier exam for central government jobs through SSC.",
    "fullDescription": "SSC CGL targets graduate aspirants for posts like Income Tax Officer, Auditor, Assistant Section Officer, and more. The course covers Tier-I to Tier-II with full syllabus and mock test series.",
    "ageGroup": "18 - 32 years",
    "subjects": ["General Intelligence", "Quantitative Aptitude", "English", "General Awareness", "Data Interpretation", "Computer Proficiency"],
    "schedule": "Mon to Sat, 7 AM - 1 PM",
    "duration": "12 Months",
    "facilities": ["Mock Tests", "Interview Preparation", "Recorded Classes", "Tier-II Special Focus"],
    "isFeatured": true
  },
  {
    "title": "SSC CHSL (Combined Higher Secondary Level)",
    "slug": "ssc",
   
    
    "examType": "12th Level",
    "image": "/Images/courses/54.jpg",
    "shortDescription": "Clerk, DEO, LDC posts through 12th-based SSC exam.",
    "fullDescription": "This course prepares students for SSC CHSL with modules for English, quantitative aptitude, reasoning, and general awareness. Special focus is given to Tier-I objective and Tier-II descriptive paper.",
    "ageGroup": "18 - 27 years",
    "subjects": ["English Language", "Quantitative Aptitude", "General Intelligence", "General Awareness", "Essay/Letter Writing (Tier-II)"],
    "schedule": "Mon to Sat, 8 AM - 12 PM",
    "duration": "10 Months",
    "facilities": ["Typing Test Practice", "Tier-II Writing Practice", "Daily Quizzes", "Doubt Solving"],
    "isFeatured": false
  },
  {
    "title": "SSC MTS (Multi-Tasking Staff)",
    "slug": "ssc",
   
    
    "examType": "10th Level",
    "image": "/Images/courses/55.jpg",
    "shortDescription": "Entry-level government exam for 10th pass candidates.",
    "fullDescription": "The SSC MTS course is structured for Tier-I CBT exam preparation, with MCQ-based training in reasoning, math, general awareness, and English. Includes full mock tests and weekly assessments.",
    "ageGroup": "18 - 25 years",
    "subjects": ["Numerical Ability", "Reasoning", "English", "General Awareness"],
    "schedule": "Mon to Sat, 9 AM - 11 AM",
    "duration": "6 Months",
    "facilities": ["Mock Exams", "Topic-wise Practice", "Mentor Support"],
    "isFeatured": false
  },
  {
    "title": "SSC JE (Junior Engineer - Civil)",
    "slug": "ssc",
    
    
    "examType": "Technical",
    "image": "/Images/courses/56.jpg",
    "shortDescription": "Technical exam for civil engineering diploma/degree holders.",
    "fullDescription": "The SSC JE Civil course prepares diploma/degree holders for Junior Engineer posts. It includes technical subject training along with general intelligence and reasoning for Paper I and II.",
    "ageGroup": "18 - 30 years",
    "subjects": ["Building Materials", "Surveying", "Soil Mechanics", "RCC Design", "Reasoning", "General Awareness"],
    "schedule": "Mon to Sat, 8 AM - 1 PM",
    "duration": "8 Months",
    "facilities": ["Tech Mock Tests", "Theory + Numericals", "Paper-I + II Coverage", "Expert Mentors"],
    "isFeatured": false
  },
  {
    "title": "SSC Stenographer (Grade C & D)",
    "slug": "ssc",
    
    
    "examType": "12th Level",
    "image": "/Images/courses/57.jpg",
    "shortDescription": "Central govt stenographer posts via SSC for 12th pass.",
    "fullDescription": "This course trains candidates for SSC Steno exams with focus on English, general intelligence, and stenography typing practice. Includes both Grade C & D levels.",
    "ageGroup": "18 - 27 years",
    "subjects": ["English Language", "General Intelligence", "General Awareness", "Stenography Typing"],
    "schedule": "Mon to Sat, 7 AM - 11 AM",
    "duration": "6 Months",
    "facilities": ["Typing Lab", "Typing Speed Tests", "Recorded Lectures", "Mock Tests"],
    "isFeatured": false
  },
  //police bharti
  {
  "title": "Maharashtra Police Bharti",
  "slug": "police",
  //"category": "Police Exams",
  "examType": "State Level - 12th Pass",
  "image": "/Images/courses/58.jpg",
  "shortDescription": "Preparation for Constable, Driver, Jail Police, Bandsman recruitment.",
  "fullDescription": "This course covers written exam subjects and physical test preparation for Maharashtra Police Bharti. Includes daily practice, mock tests, and ground training for physical eligibility.",
  "ageGroup": "18 - 28 years",
  "subjects": ["Mathematics", "Marathi Grammar", "General Intelligence", "Current Affairs", "Reasoning"],
  "schedule": "Mon to Sat, 6 AM - 11 AM",
  "duration": "6 Months",
  "facilities": ["Physical Ground Training", "Practice Tests", "Current Affairs PDF", "Mock Physical Tests"],
  "isFeatured": false
},
{
  "title": "NDA - National Defence Academy",
  "slug": "police",
  
  
  "examType": "Defense Entry - 12th Pass",
  "image": "/Images/courses/59.jpg",
  "shortDescription": "Prepare for NDA written and SSB interview for Army/Navy/Airforce.",
  "fullDescription": "This course covers NDA Math, GAT, and SSB Interview training. Designed for 12th pass students aiming to join defense forces as officers. Includes physical fitness and personality development sessions.",
  "ageGroup": "16.5 - 19.5 years",
  "subjects": ["Mathematics", "General Ability Test", "English", "Science", "Geography & History"],
  "schedule": "Mon to Sat, 7 AM - 12 PM",
  "duration": "12 Months",
  "facilities": ["SSB Training", "Mock Interviews", "Personality Development", "Weekly Assessments"],
  "isFeatured": false
},
{
  "title": "SSC CPO (SI in CAPFs/Delhi Police)",
  "slug": "police",
 
  
  "examType": "Central Level - Graduate",
  "image": "/Images/courses/60.jpg",
  "shortDescription": "Recruitment of Sub-Inspectors in Delhi Police & Central Forces.",
  "fullDescription": "This course is aimed at graduates appearing for SSC CPO, focusing on General Intelligence, Quant, English, and Physical Endurance Test. It prepares for both Paper-I and Paper-II.",
  "ageGroup": "20 - 25 years",
  "subjects": ["General Intelligence", "Quantitative Aptitude", "English", "General Awareness", "Comprehension"],
  "schedule": "Mon to Sat, 8 AM - 1 PM",
  "duration": "8 Months",
  "facilities": ["Online Mock Tests", "Paper I & II Coverage", "Physical Test Training", "Doubt Solving"],
  "isFeatured": false
}
]

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    await Course.deleteMany();
    await Course.insertMany(courses);
    console.log(" Course data seeded");
    process.exit();
  })
  .catch((err) => console.error(err));





 




