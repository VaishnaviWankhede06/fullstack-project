const Testimonial = require('../models/Testimonial');

exports.getAllTestimonials = async (req , res) => {
    try{
        const data = await Testimonial.find();
        res.status(200).json(data);
    }catch(error){
            res.status(500).json({message :"failed to fetch ", error})
    }
};

// exports.createTestimonial = async(req , res) =>{
//     try{
//           console.log(req.body);
//         console.log(req.file);
//         const newdata = new Testimonial(
//             {
//       name: req.body.name,
//       quote: req.body.quote,

//       photo: req.file
//         ? `/uploads/gallery/${req.file.filename}`
//         : "",
//     }
//         );
//         const saved = await newdata.save();
//         res.status(201).json(saved);
//     } catch(error){
//         res.status(500).json({message: "Error saving testimonial", error})
//     }
// }


exports.createTestimonial = async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    const newdata = new Testimonial({
      name: req.body.name,
      quote: req.body.quote,
      photo: req.file ? `/uploads/gallery/${req.file.filename}` : "",
    });

    const saved = await newdata.save();
    res.status(201).json(saved);

  } catch (error) {
    console.log("ERROR:", error);
    res.status(500).json({
      message: "Error saving testimonial",
      error: error.message,
    });
  }
};
exports.deleteTestimonial = async(req , res) =>{
    try{
        const deleted = await Testimonial.findByIdAndDelete(req.params.id);
        if(!deleted) return res.status(400).json({message:'Testimonial Not Found'});
        res.status(201).json({message:"deleted"});
    }catch(error){
        res.status(500).json({message: "Error saving testimonial", error})
    }
};
