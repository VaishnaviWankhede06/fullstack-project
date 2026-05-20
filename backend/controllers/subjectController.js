const { Subject } = require('../models/Subject');

// Create Subject
const createSubject = async (req, res) => {
  try {
    const { name, status } = req.body;

    const subject = new Subject({
      name,
      
      status
    });

    const savedSubject = await subject.save();

    res.status(201).json({
      success: true,
      message: "Subject created successfully",
      data: savedSubject
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating subject",
      error: error.message
    });
  }
};

// Get All Subjects
const getAllSubjects = async (req, res) => {
  try {
    const subjects = await Subject.find()
      

    res.status(200).json({
      success: true,
      count: subjects.length,
      data: subjects
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching subjects",
      error: error.message
    });
  }
};

// Get Single Subject
const getSubjectById = async (req, res) => {
  try {
    const subject = await Subject.findById(req.params.id)
      
    if (!subject) {
      return res.status(404).json({
        success: false,
        message: "Subject not found"
      });
    }

    res.status(200).json({
      success: true,
      data: subject
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching subject",
      error: error.message
    });
  }
};

// Update Subject
const updateSubject = async (req, res) => {
  try {
    const updatedSubject = await Subject.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedSubject) {
      return res.status(404).json({
        success: false,
        message: "Subject not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Subject updated successfully",
      data: updatedSubject
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating subject",
      error: error.message
    });
  }
};

// Delete Subject
const deleteSubject = async (req, res) => {
  try {
    const deletedSubject = await Subject.findByIdAndDelete(req.params.id);

    if (!deletedSubject) {
      return res.status(404).json({
        success: false,
        message: "Subject not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Subject deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting subject",
      error: error.message
    });
  }
};

module.exports = {
  createSubject,
  getAllSubjects,
  getSubjectById,
  updateSubject,
  deleteSubject
};