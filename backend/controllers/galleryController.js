const Gallery = require('../models/Gallery');

// const path = require("path");

exports.AddImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Image file is required" });
    }

    const imageUrl = `/uploads/gallery/${req.file.filename}`; // path to serve later

    const newImage = new Gallery({
      url: imageUrl,
      caption: req.body.caption,
      category: req.body.category || "general",
    });

    const saved = await newImage.save();
    res.status(200).json(saved);
  } catch (error) {
    res.status(500).json({ message: "Upload failed", error });
  }
};

exports.getAllImages = async (req , res) =>{
    try{
        const data = await Gallery.find().sort({createdAt: -1});
        res.status(200).json(data);
    } catch(error){
        res.status(500).json({message :"failed to fetch feature", error});
    }
};



//for detele images
exports.DeleteImage = async (req , res) =>{
    try{
        const deleteData = await Gallery.findByIdAndDelete(req.params.id);
        if(!deleteData) return res.status(404).json({message: "Image not found"});
        res.status(200).json({ message: "Image deleted successfully" });
    }catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
