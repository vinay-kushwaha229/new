const pool = require('../config/database');

const adminMiddleware = async (req, res, next) => {
  try {
    const userId = req.user.userId;

    const [user] = await pool.query('SELECT is_admin FROM users WHERE id = ?', [userId]);

    if (user.length === 0 || !user[0].is_admin) {
      return res.status(403).json({ error: 'Access denied. Admin only.' });
    }

    next();
  } catch (error) {
    console.error('Admin middleware error:', error);
    res.status(500).json({ error: 'Authorization failed' });
  }
};

module.exports = adminMiddleware;
