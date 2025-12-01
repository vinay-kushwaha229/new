const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const {
  getAgencies,
  getJobSeekersForAgency,
  getAgencyForJobSeeker,
  updateRequestStatus,
  sendRequestToJobSeeker,
  sendRequestToAgency,
  getMyProfile
} = require('../controllers/userController');

router.get('/agencies', getAgencies);
router.get('/job-seekers', authMiddleware, getJobSeekersForAgency);
router.get('/my-agencies', authMiddleware, getAgencyForJobSeeker);
router.get('/my-profile', authMiddleware, getMyProfile);
router.post('/update-request-status', authMiddleware, updateRequestStatus);
router.post('/send-request', authMiddleware, sendRequestToJobSeeker);
router.post('/send-request-to-agency', authMiddleware, sendRequestToAgency);

module.exports = router;
