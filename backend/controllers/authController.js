const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/database');
const { sendOTPEmail } = require('../config/email');

// Generate 6-digit OTP
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// Register user
const register = async (req, res) => {
  let connection;
  
  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      gender,
      userType,
      hobbies,
      agencyId
    } = req.body;

    connection = await pool.getConnection();

    // Check if user already exists
    const [userExists] = await connection.query('SELECT * FROM users WHERE email = ?', [email]);
    if (userExists.length > 0) {
      return res.status(400).json({ error: 'User already exists with this email' });
    }

    const profileImage = req.files?.profileImage ? req.files.profileImage[0].filename : null;
    const resume = req.files?.resume ? req.files.resume[0].filename : null;

    // Generate OTP
    const otp = generateOTP();
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    // Parse hobbies if it's a string
    const hobbiesJson = typeof hobbies === 'string' ? hobbies : JSON.stringify(hobbies || []);

    // Insert user
    const [result] = await connection.query(
      `INSERT INTO users (first_name, last_name, email, phone, gender, user_type, hobbies, 
       profile_image, resume, agency_id, otp, otp_expiry) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [firstName, lastName, email, phone, gender, userType, hobbiesJson, profileImage, resume, 
       agencyId || null, otp, otpExpiry]
    );

    const userId = result.insertId;

    // Send OTP email
    await sendOTPEmail(email, otp);

    // Create agency request if job seeker selected an agency
    if (userType === 'Job Seeker' && agencyId) {
      await connection.query(
        'INSERT INTO agency_requests (job_seeker_id, agency_id) VALUES (?, ?)',
        [userId, agencyId]
      );
    }

    res.status(201).json({
      message: 'Registration successful. Please check your email for OTP.',
      userId: userId
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Registration failed: ' + error.message });
  } finally {
    if (connection) connection.release();
  }
};

// Verify OTP
const verifyOTP = async (req, res) => {
  try {
    const { userId, otp } = req.body;

    const [result] = await pool.query(
      'SELECT * FROM users WHERE id = ? AND otp = ? AND otp_expiry > NOW()',
      [userId, otp]
    );

    if (result.length === 0) {
      return res.status(400).json({ error: 'Invalid or expired OTP' });
    }

    await pool.query(
      'UPDATE users SET is_verified = true, otp = NULL, otp_expiry = NULL WHERE id = ?',
      [userId]
    );

    res.json({ message: 'OTP verified successfully' });
  } catch (error) {
    console.error('OTP verification error:', error);
    res.status(500).json({ error: 'OTP verification failed' });
  }
};

// Set password
const setPassword = async (req, res) => {
  try {
    const { userId, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    await pool.query(
      'UPDATE users SET password_hash = ? WHERE id = ?',
      [hashedPassword, userId]
    );

    res.json({ message: 'Password set successfully. You can now login.' });
  } catch (error) {
    console.error('Set password error:', error);
    res.status(500).json({ error: 'Failed to set password' });
  }
};

// Login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const [result] = await pool.query(
      'SELECT * FROM users WHERE email = ? AND is_verified = true',
      [email]
    );

    if (result.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials or account not verified' });
    }

    const user = result[0];
    const isPasswordValid = await bcrypt.compare(password, user.password_hash);

    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { userId: user.id, email: user.email, userType: user.user_type },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE }
    );

    res.json({
      token,
      user: {
        id: user.id,
        firstName: user.first_name,
        lastName: user.last_name,
        email: user.email,
        userType: user.user_type,
        isAdmin: user.is_admin || false
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
};

module.exports = { register, verifyOTP, setPassword, login };
