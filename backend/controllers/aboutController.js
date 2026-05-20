const About = require('../models/About');

exports.getAbout = async (req , res) =>{
    try{
        const data = await About.findOne();
        res.status(200).json(data);
    }catch(error){
        res.status(500).json({ message: "Error fetching", error });
    }
};



// exports.setAbout = async (req , res) => {
//     try{
//         const { name , location, description, services, image, mission,image1,vision, image2} = req.body;
//         let about = await About.findOne();

//         if(about){
//             about.name = name;
//             about.location = location;
//             about.description = description;
//             about.services = services;
//             about.image = image;
//             about.mission = mission;
//             about.image1 = image1;
//             about.vision = vision;
//             about.image2 = image2

//             await about.save();
//             res.status(200).json({ message: "About info updated successfully", about });
//         } else{
//             about = await About.create({
//         name,
//         location,
//         description,
//         services,
//         image,
//         mission,
//         image1,
//         vision,
//         image2
//       });
//       res.status(201).json({ message: "About info created successfully", about });
//         } 
//     } catch (err) {
//     res.status(500).json({ error: "Failed to save About information." });
//   }

exports.setAbout = async (req, res) => {
  try {
    const { name, location, description, mission } = req.body;

    const services = Array.isArray(req.body.services)
      ? req.body.services
      : req.body.services
      ? [req.body.services]
      : [];

    const vision = Array.isArray(req.body.vision)
      ? req.body.vision
      : req.body.vision
      ? [req.body.vision]
      : [];

    const image = req.files?.image ? req.files.image[0].filename : null;
    const image1 = req.files?.image1 ? req.files.image1[0].filename : null;
    const image2 = req.files?.image2 ? req.files.image2[0].filename : null;

    let about = await About.findOne();

    if (about) {
      about.name = name;
      about.location = location;
      about.description = description;
      about.services = services;
      if (image) about.image = image;
      about.mission = mission;
      if (image1) about.image1 = image1;
      about.vision = vision;
      if (image2) about.image2 = image2;

      await about.save();

      res.status(200).json({ message: "Updated successfully", about });
    } else {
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

      res.status(201).json({ message: "Created successfully", about });
    }
  } catch (err) {
    console.error("🔥 ERROR:", err); // 👈 ADD THIS
    res.status(500).json({ error: "Failed to save About information." });
  }
};