const Admin = require('../models/Admin');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Change Password
// Change Password
const { ObjectId } = require('mongoose').Types;

// exports.changePassword = async (req, res) => {
//   console.log("Request body:", req.body); // Debug
//   const { adminId, currentPassword, newPassword } = req.body;
//   console.log("Admin model collection name:", Admin.collection.collectionName); 
//   // In your database connection file
// mongoose.connection.on('connected', () => {
//   console.log(`MongoDB connected to database: ${mongoose.connection.db.databaseName}`);
// });

//   try {
//     const { adminId, currentPassword, newPassword } = req.body;
    
//     if (!adminId) return res.status(400).json({ message: "Admin ID is required" });

//     // Debug: Log all admins
//     const allAdmins = await Admin.find({});
//     console.log("All admins in DB:", allAdmins);

//     const admin = await Admin.findById(adminId);
//     console.log("Found admin by ID:", admin);
    
//     if (!admin) return res.status(404).json({ message: "Admin not found" });

//     const isMatch = await bcrypt.compare(currentPassword, admin.password);
//     if (!isMatch) return res.status(400).json({ message: "Incorrect current password" });

//     const salt = await bcrypt.genSalt(10);
//     admin.password = await bcrypt.hash(newPassword, salt);
//     await admin.save();
    
//     res.json({ message: "Password updated successfully" });
//   } catch (err) {
//     console.error("Password change error:", err);
//     res.status(500).json({ message: "Error updating password", error: err.message });
//   }
// };

exports.changePassword = async (req, res) => {
  const { adminId, currentPassword, newPassword } = req.body;

  try {
    if (!adminId) return res.status(400).json({ message: "Admin ID is required" });

    const admin = await Admin.findById(adminId);
    console.log(admin)
    if (!admin) return res.status(404).json({ message: "Admin not found" });

    const isMatch = await admin.comparePassword(currentPassword);
    if (!isMatch) return res.status(400).json({ message: "Incorrect current password" });

    // Hash the new password manually
    const salt = await bcrypt.genSalt(10);
    admin.password = await bcrypt.hash(newPassword, salt);
    await admin.save();
    console.log("✅ Password updated and saved to DB");
    res.json({ message: "Password updated successfully" });
  } catch (err) {
    console.error("Password change error:", err);
    res.status(500).json({ message: "Error updating password", error: err.message });
  }
};


// Add another admin
exports.createAdmin = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const existing = await Admin.findOne({ email });
    if (existing) return res.status(400).json({ message: "Admin already exists" });

    const newAdmin = await Admin.create({ name, email, password });
    res.status(201).json({ message: "Admin created", newAdmin });
  } catch (err) {
    res.status(500).json({ message: "Error creating admin", err });
  }
};

// View login activity (mocked)
exports.getLoginActivity = async (req, res) => {
  res.json([
    { email: "admin@example.com", date: "2025-07-01", time: "10:30 AM", status: "Success" },
    { email: "admin@example.com", date: "2025-06-28", time: "08:20 PM", status: "Success" },
  ]);
};



