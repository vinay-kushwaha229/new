const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const adminMiddleware = require('../middleware/admin');
const {
  getAllUsers,
  getAllRequests,
  getAllChats,
  getDashboardStats,
  sendAdminMessage,
  deleteUser
} = require('../controllers/adminController');

// All routes require authentication and admin role
router.use(authMiddleware);
router.use(adminMiddleware);

router.get('/users', getAllUsers);
router.get('/requests', getAllRequests);
router.get('/chats', getAllChats);
router.get('/stats', getDashboardStats);
router.post('/send-message', sendAdminMessage);
router.delete('/users/:userId', deleteUser);

module.exports = router;
