const pool = require('../config/database');

// Get all agencies (for dropdown)
const getAgencies = async (req, res) => {
  try {
    const [result] = await pool.query(
      `SELECT id, first_name, last_name, email FROM users WHERE user_type = 'Agency'`
    );
    res.json(result);
  } catch (error) {
    console.error('Get agencies error:', error);
    res.status(500).json({ error: 'Failed to fetch agencies' });
  }
};

// Get job seekers for an agency
const getJobSeekersForAgency = async (req, res) => {
  try {
    const agencyId = req.user.userId;

    // Get all job seekers with their request status for this agency
    const [result] = await pool.query(
      `SELECT u.id, u.first_name, u.last_name, u.email, u.phone, u.gender, 
              u.hobbies, u.profile_image, u.resume, u.created_at,
              ar.status, ar.id as request_id
       FROM users u
       LEFT JOIN agency_requests ar ON u.id = ar.job_seeker_id AND ar.agency_id = ?
       WHERE u.user_type = 'Job Seeker'
       ORDER BY u.created_at DESC`,
      [agencyId]
    );

    // Parse hobbies JSON for each user
    const parsedResult = result.map(user => ({
      ...user,
      hobbies: typeof user.hobbies === 'string' ? JSON.parse(user.hobbies) : user.hobbies,
      status: user.status || 'not_requested'
    }));

    res.json(parsedResult);
  } catch (error) {
    console.error('Get job seekers error:', error);
    res.status(500).json({ error: 'Failed to fetch job seekers' });
  }
};

// Get all agencies for job seeker with request status
const getAgencyForJobSeeker = async (req, res) => {
  try {
    const jobSeekerId = req.user.userId;

    // Get all agencies with their request status for this job seeker
    const [result] = await pool.query(
      `SELECT u.id, u.first_name, u.last_name, u.email, u.phone, 
              u.profile_image, u.created_at,
              ar.status, ar.id as request_id
       FROM users u
       LEFT JOIN agency_requests ar ON u.id = ar.agency_id AND ar.job_seeker_id = ?
       WHERE u.user_type = 'Agency' AND u.is_admin = FALSE
       ORDER BY u.created_at DESC`,
      [jobSeekerId]
    );

    // Add status for agencies without requests
    const agencies = result.map(agency => ({
      ...agency,
      status: agency.status || 'not_requested'
    }));

    res.json(agencies);
  } catch (error) {
    console.error('Get agencies error:', error);
    res.status(500).json({ error: 'Failed to fetch agencies' });
  }
};

// Update agency request status
const updateRequestStatus = async (req, res) => {
  try {
    const { requestId, status } = req.body;
    const agencyId = req.user.userId;

    const [result] = await pool.query(
      `UPDATE agency_requests 
       SET status = ?, updated_at = NOW() 
       WHERE id = ? AND agency_id = ?`,
      [status, requestId, agencyId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Request not found' });
    }

    res.json({ message: 'Request status updated' });
  } catch (error) {
    console.error('Update request status error:', error);
    res.status(500).json({ error: 'Failed to update request status' });
  }
};

// Send request to job seeker (from agency)
const sendRequestToJobSeeker = async (req, res) => {
  try {
    const { jobSeekerId } = req.body;
    const agencyId = req.user.userId;

    // Check if request already exists
    const [existing] = await pool.query(
      'SELECT * FROM agency_requests WHERE job_seeker_id = ? AND agency_id = ?',
      [jobSeekerId, agencyId]
    );

    if (existing.length > 0) {
      return res.status(400).json({ error: 'Request already exists' });
    }

    // Create new request
    const [result] = await pool.query(
      'INSERT INTO agency_requests (job_seeker_id, agency_id, status) VALUES (?, ?, ?)',
      [jobSeekerId, agencyId, 'pending']
    );

    res.json({ 
      message: 'Request sent successfully',
      requestId: result.insertId
    });
  } catch (error) {
    console.error('Send request error:', error);
    res.status(500).json({ error: 'Failed to send request' });
  }
};

// Send request to agency (from job seeker)
const sendRequestToAgency = async (req, res) => {
  try {
    const { agencyId } = req.body;
    const jobSeekerId = req.user.userId;

    // Check if request already exists
    const [existing] = await pool.query(
      'SELECT * FROM agency_requests WHERE job_seeker_id = ? AND agency_id = ?',
      [jobSeekerId, agencyId]
    );

    if (existing.length > 0) {
      return res.status(400).json({ error: 'Request already exists' });
    }

    // Create new request
    const [result] = await pool.query(
      'INSERT INTO agency_requests (job_seeker_id, agency_id, status) VALUES (?, ?, ?)',
      [jobSeekerId, agencyId, 'pending']
    );

    res.json({ 
      message: 'Request sent successfully',
      requestId: result.insertId
    });
  } catch (error) {
    console.error('Send request error:', error);
    res.status(500).json({ error: 'Failed to send request' });
  }
};

// Get current user profile
const getMyProfile = async (req, res) => {
  try {
    const userId = req.user.userId;

    const [result] = await pool.query(
      `SELECT id, first_name, last_name, email, phone, gender, user_type, 
              hobbies, profile_image, resume, created_at
       FROM users 
       WHERE id = ?`,
      [userId]
    );

    if (result.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    const user = result[0];
    // Parse hobbies JSON
    user.hobbies = typeof user.hobbies === 'string' ? JSON.parse(user.hobbies) : user.hobbies;

    res.json(user);
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
};

module.exports = {
  getAgencies,
  getJobSeekersForAgency,
  getAgencyForJobSeeker,
  updateRequestStatus,
  sendRequestToJobSeeker,
  sendRequestToAgency,
  getMyProfile
};
