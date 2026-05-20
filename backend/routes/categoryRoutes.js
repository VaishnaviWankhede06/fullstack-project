const express = require('express');
const router = express.Router();

const {
  getCategory,
  getCategoryById,
  createCategories,
  updateCategory,
  deleteCategory
} = require('../controllers/categoryController');

// Create category
router.post('/', createCategories);  
// POST /api/categories

// Get all categories
router.get('/', getCategory);  
// GET /api/categories

// Get category by ID
router.get('/:id', getCategoryById);  
// GET /api/categories/:id

// Update category
router.put('/:id', updateCategory);  
// PUT /api/categories/:id

// Delete category
router.delete('/:id', deleteCategory);  
// DELETE /api/categories/:id



module.exports = router;