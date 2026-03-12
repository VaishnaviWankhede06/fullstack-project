const Feature = require('../models/Feature');

//get all data
exports.getFeatures = async(req , res) =>{
    try{
        const features = await Feature.find();
        res.json(features)
    } catch(error) {
        res.status(500).json({message :"failed to fetch feature", error});
    }
}


//create features
exports.createFeatures = async (req, res)=>{
    try{
        const newFeature = new Feature( req.body);
        const saved = await newFeature.save();
        res.status(200).json(saved);
    }catch(error){
        res.status(400).json({ message: "Invalid data", error })
    }
};

//update features
exports.updateFeature = async (req , res) =>{
        try{
            const updated = await Feature.findByIdAndUpdate(req.params.id,req.body,{
            new:true
        });
        if(!updated) return res.status(400).json({message: "Feature not found" });
        res.status(201).json(updated);
        } catch(error){
             res.status(500).json({ message: "Server error", error });
        }
};

//delete feature 
exports.deleteFeature = async (req , res) =>{
    try{
        const deleted = await Feature.findByIdAndDelete(req.params.id);
        if(!deleted) return res.status(400).json({message:"Feature Not Found"});
        res.status(201).json({message:"Feature Deleted Successfully"});
    }catch(error){
         res.status(500).json({ message: "Server error", error });
    }
};
