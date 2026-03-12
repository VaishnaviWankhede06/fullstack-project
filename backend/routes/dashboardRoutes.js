const express = require('express')
const router = express.Router();
const {getDashboardStats, getDashboardStats1} = require('../controllers/dashboardController');

router.get('/',getDashboardStats);
router.get('/stats', getDashboardStats1)
module.exports = router;