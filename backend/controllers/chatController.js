const pool = require('../config/database');

// Send message
const sendMessage = async (req, res) => {
  try {
    const senderId = req.user.userId;
    const { receiverId, message } = req.body;

    console.log(`💬 Chat request: User ${senderId} → User ${receiverId}`);

    // Check if sender or receiver is admin
    const [senderUser] = await pool.query('SELECT is_admin FROM users WHERE id = ?', [senderId]);
    const [receiverUser] = await pool.query('SELECT is_admin FROM users WHERE id = ?', [receiverId]);

    const senderIsAdmin = senderUser[0]?.is_admin === 1;
    const receiverIsAdmin = receiverUser[0]?.is_admin === 1;
    const isAdminInvolved = senderIsAdmin || receiverIsAdmin;

    console.log(`👤 Sender ${senderId} is admin: ${senderIsAdmin}`);
    console.log(`👤 Receiver ${receiverId} is admin: ${receiverIsAdmin}`);
    console.log(`✅ Admin involved: ${isAdminInvolved}`);

    // If admin is involved, allow chat without checking request status
    if (!isAdminInvolved) {
      console.log('🔍 Checking agency request status...');
      // Check if users can chat (request must be accepted)
      const [canChat] = await pool.query(
        `SELECT * FROM agency_requests 
         WHERE ((job_seeker_id = ? AND agency_id = ?) OR (job_seeker_id = ? AND agency_id = ?))
         AND status = 'accepted'`,
        [senderId, receiverId, receiverId, senderId]
      );

      if (canChat.length === 0) {
        console.log('❌ No accepted request found');
        return res.status(403).json({ error: 'Cannot send message. Request not accepted.' });
      }
      console.log('✅ Request accepted, allowing chat');
    } else {
      console.log('✅ Admin involved, bypassing request check');
    }

    const [result] = await pool.query(
      'INSERT INTO chat_messages (sender_id, receiver_id, message) VALUES (?, ?, ?)',
      [senderId, receiverId, message]
    );

    const messageData = {
      id: result.insertId,
      sender_id: senderId,
      receiver_id: receiverId,
      message: message,
      is_read: false,
      created_at: new Date()
    };

    console.log('✅ Message saved successfully');

    // Emit socket event to receiver
    console.log(`📡 Emitting to room: user_${receiverId}`);
    const io = req.app.get('io');
    io.to(`user_${receiverId}`).emit('newMessage', messageData);
    
    // Also emit to sender for confirmation
    io.to(`user_${senderId}`).emit('newMessage', messageData);
    console.log(`📡 Also emitted to sender room: user_${senderId}`);

    res.json(messageData);
  } catch (error) {
    console.error('❌ Send message error:', error);
    res.status(500).json({ error: 'Failed to send message: ' + error.message });
  }
};

// Get chat history
const getChatHistory = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { otherUserId } = req.params;

    const [result] = await pool.query(
      `SELECT * FROM chat_messages 
       WHERE (sender_id = ? AND receiver_id = ?) OR (sender_id = ? AND receiver_id = ?)
       ORDER BY created_at ASC`,
      [userId, otherUserId, otherUserId, userId]
    );

    // Mark messages as read
    await pool.query(
      'UPDATE chat_messages SET is_read = true WHERE receiver_id = ? AND sender_id = ?',
      [userId, otherUserId]
    );

    res.json(result);
  } catch (error) {
    console.error('Get chat history error:', error);
    res.status(500).json({ error: 'Failed to fetch chat history' });
  }
};

// Get chat list
const getChatList = async (req, res) => {
  try {
    const userId = req.user.userId;

    const [result] = await pool.query(
      `SELECT DISTINCT 
         CASE WHEN sender_id = ? THEN receiver_id ELSE sender_id END as other_user_id,
         u.first_name, u.last_name, cm.message, cm.created_at, cm.is_read
       FROM chat_messages cm
       JOIN users u ON u.id = CASE WHEN sender_id = ? THEN receiver_id ELSE sender_id END
       WHERE sender_id = ? OR receiver_id = ?
       ORDER BY cm.created_at DESC`,
      [userId, userId, userId, userId]
    );

    res.json(result);
  } catch (error) {
    console.error('Get chat list error:', error);
    res.status(500).json({ error: 'Failed to fetch chat list' });
  }
};

module.exports = { sendMessage, getChatHistory, getChatList };
