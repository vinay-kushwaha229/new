const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { register, verifyOTP, setPassword, login } = require('../controllers/authController');

router.post('/register', upload.fields([
  { name: 'profileImage', maxCount: 1 },
  { name: 'resume', maxCount: 1 }
]), register);

router.post('/verify-otp', verifyOTP);
router.post('/set-password', setPassword);
router.post('/login', login);

module.exports = router;
