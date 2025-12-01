const pool = require('../config/database');

// Get all users (agencies and job seekers)
const getAllUsers = async (req, res) => {
  try {
    const [users] = await pool.query(
      `SELECT id, first_name, last_name, email, phone, gender, user_type, 
              hobbies, profile_image, resume, is_verified, created_at 
       FROM users 
       WHERE is_admin = FALSE
       ORDER BY created_at DESC`
    );

    const parsedUsers = users.map(user => ({
      ...user,
      hobbies: typeof user.hobbies === 'string' ? JSON.parse(user.hobbies) : user.hobbies
    }));

    res.json(parsedUsers);
  } catch (error) {
    console.error('Get all users error:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
};

// Get all agency requests
const getAllRequests = async (req, res) => {
  try {
    const [requests] = await pool.query(
      `SELECT ar.*, 
              js.first_name as job_seeker_name, js.last_name as job_seeker_lastname, js.email as job_seeker_email,
              ag.first_name as agency_name, ag.last_name as agency_lastname, ag.email as agency_email
       FROM agency_requests ar
       JOIN users js ON ar.job_seeker_id = js.id
       JOIN users ag ON ar.agency_id = ag.id
       ORDER BY ar.created_at DESC`
    );

    res.json(requests);
  } catch (error) {
    console.error('Get all requests error:', error);
    res.status(500).json({ error: 'Failed to fetch requests' });
  }
};

// Get all chat messages
const getAllChats = async (req, res) => {
  try {
    const [chats] = await pool.query(
      `SELECT cm.*, 
              sender.first_name as sender_name, sender.last_name as sender_lastname,
              receiver.first_name as receiver_name, receiver.last_name as receiver_lastname
       FROM chat_messages cm
       JOIN users sender ON cm.sender_id = sender.id
       JOIN users receiver ON cm.receiver_id = receiver.id
       ORDER BY cm.created_at DESC
       LIMIT 100`
    );

    res.json(chats);
  } catch (error) {
    console.error('Get all chats error:', error);
    res.status(500).json({ error: 'Failed to fetch chats' });
  }
};

// Get dashboard statistics
const getDashboardStats = async (req, res) => {
  try {
    const [totalUsers] = await pool.query('SELECT COUNT(*) as count FROM users WHERE is_admin = FALSE');
    const [totalAgencies] = await pool.query('SELECT COUNT(*) as count FROM users WHERE user_type = "Agency"');
    const [totalJobSeekers] = await pool.query('SELECT COUNT(*) as count FROM users WHERE user_type = "Job Seeker"');
    const [totalRequests] = await pool.query('SELECT COUNT(*) as count FROM agency_requests');
    const [pendingRequests] = await pool.query('SELECT COUNT(*) as count FROM agency_requests WHERE status = "pending"');
    const [acceptedRequests] = await pool.query('SELECT COUNT(*) as count FROM agency_requests WHERE status = "accepted"');
    const [totalMessages] = await pool.query('SELECT COUNT(*) as count FROM chat_messages');

    res.json({
      totalUsers: totalUsers[0].count,
      totalAgencies: totalAgencies[0].count,
      totalJobSeekers: totalJobSeekers[0].count,
      totalRequests: totalRequests[0].count,
      pendingRequests: pendingRequests[0].count,
      acceptedRequests: acceptedRequests[0].count,
      totalMessages: totalMessages[0].count
    });
  } catch (error) {
    console.error('Get dashboard stats error:', error);
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
};

// Send message as admin to any user
const sendAdminMessage = async (req, res) => {
  try {
    const adminId = req.user.userId;
    const { receiverId, message } = req.body;

    console.log(`💬 Admin message: User ${adminId} → User ${receiverId}`);

    const [result] = await pool.query(
      'INSERT INTO chat_messages (sender_id, receiver_id, message) VALUES (?, ?, ?)',
      [adminId, receiverId, message]
    );

    const messageData = {
      id: result.insertId,
      sender_id: adminId,
      receiver_id: receiverId,
      message: message,
      is_read: false,
      created_at: new Date()
    };

    console.log('✅ Admin message saved successfully');

    // Emit socket event to receiver
    console.log(`📡 Emitting to room: user_${receiverId}`);
    const io = req.app.get('io');
    io.to(`user_${receiverId}`).emit('newMessage', messageData);
    
    // Also emit to sender (admin) for confirmation
    io.to(`user_${adminId}`).emit('newMessage', messageData);
    console.log(`📡 Also emitted to admin room: user_${adminId}`);

    res.json(messageData);
  } catch (error) {
    console.error('❌ Send admin message error:', error);
    res.status(500).json({ error: 'Failed to send message' });
  }
};

// Delete user
const deleteUser = async (req, res) => {
  try {
    const { userId } = req.params;

    await pool.query('DELETE FROM users WHERE id = ?', [userId]);

    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({ error: 'Failed to delete user' });
  }
};

module.exports = {
  getAllUsers,
  getAllRequests,
  getAllChats,
  getDashboardStats,
  sendAdminMessage,
  deleteUser
};
