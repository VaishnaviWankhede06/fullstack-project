const Testimonial = require('../models/Testimonial');

exports.getAllTestimonials = async (req , res) => {
    try{
        const data = await Testimonial.find();
        res.status(200).json(data);
    }catch(error){
            res.status(500).json({message :"failed to fetch ", error})
    }
};

exports.createTestimonial = async(req , res) =>{
    try{
        const newdata = new Testimonial(req.body);
        const saved = newdata.save();
        res.status(201).json(saved);
    } catch(error){
        res.status(500).json({message: "Error saving testimonial", error})
    }
}

exports.deleteTestimonial = async(req , res) =>{
    try{
        const deleted = await Testimonial.findByIdAndDelete(req.params.id);
        if(!deleted) return res.status(400).json({message:'Testimonial Not Found'});
        res.status(201).json({message:"deleted"});
    }catch(error){
        res.status(500).json({message: "Error saving testimonial", error})
    }
};
