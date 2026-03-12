const express = require('express');
const router = express.Router();
const {
 changePassword,
  createAdmin,
  getLoginActivity
} = require('../controllers/adminController');

router.post('/change-password', changePassword);
router.post('/add-admin', createAdmin);
router.get('/login-activity', getLoginActivity);

module.exports = router;
