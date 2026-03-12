const User = require('../models/User')
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Admission = require('../models/Admission')
//Register Controller
exports.registerUser = async (req , res) => {
    try{
        const {name, email, phone, password} = req.body;
        const existingUser = await User.findOne({email});
        if(existingUser)  return res.status(400).json({ message: "Email already exists" });

        const user = new User({name, email, phone, password, role : 'student'});
        await user.save();

        res.status(201).json({message: "User registered successfully", user});
    } catch(err){
               res.status(500).json({ message: "Error during registration", error: err.message });
    }
};

//get register admin
exports.getAdmins = async (req, res) => {
  try {
    const admins = await User.find();
    res.status(200).json(admins);
  } catch (err) {
    res.status(500).json({ message: "Error fetching admins", error: err.message });
  }
};

//login controller
// exports.loginUser = async (req , res) =>{
//     try{
//         const {email , password}  = req.body;
//     const user = await User.findOne({email});
//     if(!user) return res.status(400).json({message:"User not found"})

//     const isMatch = await bcrypt.compare(password , user.password)
//     if(!isMatch) return res.status(400).json({ message: "Invalid password" });

//     const token = jwt.sign({id:user._id, role:user.role}, process.env.JWT_SECRET, {
//          expiresIn: '1d',
//     });

//     res.status(200).json({token,user});
//     } catch(err){
//           res.status(500).json({ message: "Login failed", error: err.message });
//     }

// };


// exports.loginUser = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const user = await User.findOne({ email }).populate("course"); //  Populate course

//     if (!user) {
//       return res.status(400).json({ message: "User not found" });
//     }

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) {
//       return res.status(400).json({ message: "Invalid password" });
//     }

//     const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
//       expiresIn: "1d",
//     });

//     res.status(200).json({ token, user }); // ✅ user now includes full course data
//   } catch (err) {
//     res.status(500).json({ message: "Login failed", error: err.message });
//   }
// };

exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    const admission = await Admission.findOne({ email: user.email });

    const courseId = admission?.course?.toString() || null;

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.status(200).json({
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        courseId, // ✅ Attach courseId from Admission
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Login failed", error: err.message });
  }
};


// Register Admin Controller
exports.registerAdmin = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    // Check if email already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    // Create admin user
    const admin = new User({
      name,
      email,
      phone,
      password,
      role: "admin", // ✅ Set role as admin
    });

    await admin.save();

    res.status(201).json({
      message: "Admin registered successfully",
      admin,
    });

  } catch (err) {
    res.status(500).json({
      message: "Error during admin registration",
      error: err.message,
    });
  }
};
