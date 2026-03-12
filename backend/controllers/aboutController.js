const About = require('../models/About');

exports.getAbout = async (req , res) =>{
    try{
        const data = await About.findOne();
        res.status(200).json(data);
    }catch(error){
        res.status(500).json({ message: "Error fetching", error });
    }
};

exports.setAbout = async (req , res) => {
    try{
        const { name , location, description, services, image, mission,image1,vision, image2} = req.body;
        let about = await About.findOne();

        if(about){
            about.name = name;
            about.location = location;
            about.description = description;
            about.services = services;
            about.image = image;
            about.mission = mission;
            about.image1 = image1;
            about.vision = vision;
            about.image2 = image2

            await about.save();
            res.status(200).json({ message: "About info updated successfully", about });
        } else{
            about = await About.create({
        name,
        location,
        description,
        services,
        image,
        mission,
        image1,
        vision,
        image2
      });
      res.status(201).json({ message: "About info created successfully", about });
        } 
    } catch (err) {
    res.status(500).json({ error: "Failed to save About information." });
  }
};


// export const createAbout = async (req, res) => {
//   try {
//     const { name, location, description, services, image } = req.body;

//     // Check if already exists
//     const existing = await About.findOne();
//     if (existing) {
//       return res.status(400).json({ message: "About info already exists. Use PUT to update." });
//     }

//     const newAbout = await About.create({
//       name,
//       location,
//       description,
//       services,
//       image
//     });

//     res.status(201).json({ message: "About info created successfully", about: newAbout });
//   } catch (err) {
//     res.status(500).json({ error: "Failed to create about info." });
//   }
// };


// // @desc    Update About Info
// // @route   PUT /api/about/:id
// export const updateAbout = async (req, res) => {
//   try {
//     const { name, location, description, services, image } = req.body;
//     const { id } = req.params;

//     const about = await About.findById(id);
//     if (!about) {
//       return res.status(404).json({ message: "About info not found." });
//     }

//     about.name = name;
//     about.location = location;
//     about.description = description;
//     about.services = services;
//     about.image = image;

//     await about.save();

//     res.status(200).json({ message: "About info updated", about });
//   } catch (err) {
//     res.status(500).json({ error: "Failed to update about info." });
//   }
// };

