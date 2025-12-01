const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const { sendMessage, getChatHistory, getChatList } = require('../controllers/chatController');

router.post('/send', authMiddleware, sendMessage);
router.get('/history/:otherUserId', authMiddleware, getChatHistory);
router.get('/list', authMiddleware, getChatList);

module.exports = router;
