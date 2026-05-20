const express = require('express');
const router = express.Router();

const {
  createSubject,
  getAllSubjects,
  getSubjectById,
  updateSubject,
  deleteSubject
} = require('../controllers/subjectController'); 

// Create a new subject
router.post('/', createSubject);  
// POST /api/subjects

// Get all subjects
router.get('/', getAllSubjects);  
// GET /api/subjects

// Get a subject by ID
router.get('/:id', getSubjectById);  
// GET /api/subjects/:id

// Update a subject by ID
router.put('/:id', updateSubject);  
// PUT /api/subjects/:id

// Delete a subject by ID
router.delete('/:id', deleteSubject);  
// DELETE /api/subjects/:id

module.exports = router;