const {Inquiry , AdmissionProcess} = require('../models/Inquiry')

// get admission process
exports.getAdmissionProcess = async (req, res) => {
  try {
    const process = await AdmissionProcess.findOne();
    res.status(200).json(process);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch admission process" });
  }
};




//update or add admission process
exports.setAdmissionProcess = async (req, res) => {
  const { steps } = req.body;
  try {
    let existing = await AdmissionProcess.findOne();
    if (existing) {
      existing.steps = steps;
      existing.updatedAt = Date.now();
      await existing.save();
      return res.status(200).json(existing);
    } else {
      const newProcess = await AdmissionProcess.create({ steps });
      return res.status(201).json(newProcess);
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to update admission process" });
  }
};



//store entries
exports.createInquiry = async(req , res) => {
    try{
        const newAdmission = new Inquiry(req.body);
        const savedAdmission = await newAdmission.save();
        res.status(200).json(savedAdmission);
    } catch(error){
           res.status(400).json({message: "Error saving admission", error})
    }
};


//get all Inquiry entries
exports.getAllInquiry = async(req ,res) => {
    try{
        const admission = await Inquiry.find();
        res.status(200).json(admission);
    } catch(error){
        res.status(500).json({ message: "Error fetching", error });
    }
};

// Delete inquiry
exports.deleteInquiry = async (req, res) => {
  try {
    await Inquiry.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Inquiry deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete inquiry' });
  }
};