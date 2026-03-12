const mongoose = require('mongoose');
const dotenv = require('dotenv');
const { AdmissionProcess } = require('../models/Inquiry');

dotenv.config();

const admissionProcess = [
  {
    steps: [
      "Visit the Institute or Contact Us Online",
      "Fill out the Admission/Inquiry Form",
      "Speak with our Counselor for Course Guidance",
      "Submit Required Documents",
      "Pay the Admission Fee",
      "Start Your Classes"
    ]
  }
];


mongoose
       .connect(process.env.MONGO_URI)
       .then( async () => {
        await AdmissionProcess.deleteMany();
        await AdmissionProcess.insertMany(admissionProcess);
        console.log("Admission data seeded");
        process.exit();
       })
       .catch((err) => console.error(err));
