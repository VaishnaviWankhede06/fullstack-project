const Brochure = require("../models/Brochure");

exports.uploadBrochure = async (req, res) => {
  const { courseId } = req.body;
  if (!req.file) return res.status(400).json({ message: "File is required" });

  try {
    const newBrochure = new Brochure({
      course: courseId,
      fileUrl: `/uploads/brochure/${req.file.filename}`,
    });

    await newBrochure.save();
    res.status(201).json(newBrochure);
  } catch (err) {
    res.status(500).json({ message: "Error uploading brochure", error: err.message });
  }
};

exports.getBrochureByCourse = async (req,res) =>{
      try{
            const brochure = await Brochure.find({course:req.params.courseId})
            res.json(brochure);
      }catch(err){
            res.status(500).json({ message: "Error fetching notes", error: err.message });
      }
};