const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const cors = require('cors');

const path = require("path");
dotenv.config();
connectDB();
const session = require('express-session');
const passport = require('passport');
require('./config/passport');

const app = express();
app.use(express.json());
app.use(cors());
// app.use("/uploads", express.static("uploads"));
app.use("/api/features", require("./routes/featureRoutes"));
app.use("/api/courses", require("./routes/courseRoutes"));
app.use("/api/categories", require("./routes/categoryRoutes"));
app.use("/api/subjects", require("./routes/subjectRoutes"));
app.use("/api/inquiries", require("./routes/inquiryRoutes"));
app.use("/api/testimonials", require('./routes/testimonialRoutes'));
app.use("/api/gallery", require('./routes/galleryRoutes'));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/api/about", require('./routes/aboutRoutes'));
app.use("/api/auth", require('./routes/authRoutes'));
app.use("/api/dashboard",require('./routes/dashboardRoutes'));
app.use('/api/admin-settings', require('./routes/adminRoutes'));
app.use('/api/admissions', require('./routes/admissionRoutes'));
app.use('/api/students',require('./routes/studentRoutes'));
app.use('/api/notes', require('./routes/notesRoutes'));
app.use('/uploads/notes', express.static('uploads/notes'));
app.use("/api/notices", require('./routes/noticeRoutes'));
app.use("/api/exam-forms", require("./routes/examFormRoutes"));
app.use("/api/brochure",require('./routes/brochureRoutes'));
app.use('/uploads/brochure',express.static('uploads/brochure'))

app.use(session({
  secret: process.env.JWT_SECRET, 
  resave: false,
  saveUninitialized: true
}));
app.use(passport.initialize());
app.use(passport.session());

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(` Server running on port ${PORT}`));
