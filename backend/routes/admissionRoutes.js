// const express = require('express');
// const router = express.Router();
// const { createAdmission, getAdmissions, deleteAdmission } = require('../controllers/admissionController');

// router.post('/', createAdmission);
// router.get('/', getAdmissions);
// router.delete('/:id', deleteAdmission);

// module.exports = router;

const express = require('express');
const router = express.Router();
const admissionController = require('../controllers/admissionController');

router.post('/', admissionController.createAdmission);
router.get('/', admissionController.getAdmissions);
router.get('/by-email/:email', admissionController.getAdmissionByEmail);
router.delete('/:id', admissionController.deleteAdmission);
router.get('/search',admissionController.searchAdmission);


module.exports = router;

