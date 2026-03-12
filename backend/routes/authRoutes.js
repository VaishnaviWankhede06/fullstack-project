const express = require('express');
const router = express.Router();
const {registerUser , loginUser, getAdmins, registerAdmin} = require('../controllers/authController')
// const passport = require('../config/passport');
const passport = require('passport');
require('../config/passport');

router.post('/register',registerUser);
router.post('/login',loginUser);
router.get('/admins',getAdmins);
router.post("/register-admin",registerAdmin);

router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

router.get(
  '/google/callback',
  passport.authenticate('google', { session: false }),
  (req, res) => {
    const user = req.user;
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: '1d',
    });

    // Redirect with token and user info as query string
    res.redirect(`http://localhost:5173/google-auth-success?token=${token}&userId=${user._id}&role=${user.role}`);
  }
);
// GOOGLE LOGIN END

module.exports = router;