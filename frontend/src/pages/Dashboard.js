import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { userAPI } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import './Dashboard.css';

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [data, setData] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user'));
    setUser(userData);
    fetchData(userData);
    fetchProfile();
  }, []);

  const fetchData = async (userData) => {
    try {
      if (userData.userType === 'Agency') {
        const response = await userAPI.getJobSeekers();
        setData(response.data);
      } else {
        const response = await userAPI.getMyAgencies();
        setData(response.data);
      }
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchProfile = async () => {
    try {
      const response = await userAPI.getMyProfile();
      setProfile(response.data);
    } catch (error) {
      console.error('Failed to fetch profile:', error);
    }
  };

  const handleRequestStatus = async (requestId, status) => {
    try {
      await userAPI.updateRequestStatus({ requestId, status });
      fetchData(user);
      alert(`Request ${status} successfully`);
    } catch (error) {
      alert('Failed to update request status');
    }
  };

  const handleSendRequest = async (jobSeekerId) => {
    try {
      await userAPI.sendRequest({ jobSeekerId });
      fetchData(user);
      alert('Request sent successfully');
    } catch (error) {
      alert(error.response?.data?.error || 'Failed to send request');
    }
  };

  const handleSendRequestToAgency = async (agencyId) => {
    try {
      await userAPI.sendRequestToAgency({ agencyId });
      fetchData(user);
      alert('Request sent to agency successfully');
    } catch (error) {
      alert(error.response?.data?.error || 'Failed to send request');
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const handleChat = (userId) => {
    if (user?.userType === 'Agency') {
      navigate(`/agency/chat/${userId}`);
    } else {
      navigate(`/jobseeker/chat/${userId}`);
    }
  };

  if (loading) return (
    <div className="dashboard">
      <div className="content">
        <LoadingSpinner />
      </div>
    </div>
  );

  return (
    <div className="dashboard">
      <div className="header">
        <h2>Dashboard</h2>
        <div>
          <span>Welcome, {user?.firstName}!</span>
          <button onClick={handleLogout} className="btn-logout">Logout</button>
        </div>
      </div>

      {user?.userType === 'Agency' ? (
        <>
          <div className="admin-contact-section">
            <div className="admin-card">
              <div className="admin-icon">👑</div>
              <div className="admin-info">
                <h3>Need Help?</h3>
                <p>Contact Admin for support and assistance</p>
              </div>
              <button 
                onClick={() => navigate('/agency/chat/5')} 
                className="btn-chat-admin"
              >
                💬 Chat with Admin
              </button>
            </div>
          </div>

          <div className="content">
            <h3>Job Seekers</h3>
          {data && data.length > 0 ? (
            <div className="cards">
              {data.map((seeker) => (
                <div key={seeker.id} className="card">
                  {seeker.profile_image && (
                    <img src={`http://localhost:5000/uploads/${seeker.profile_image}`} alt="Profile" />
                  )}
                  <h4>{seeker.first_name} {seeker.last_name}</h4>
                  <p>Email: {seeker.email}</p>
                  <p>Phone: {seeker.phone}</p>
                  <p>Gender: {seeker.gender}</p>
                  <p>Hobbies: {seeker.hobbies?.join(', ')}</p>
                  {seeker.status !== 'not_requested' && (
                    <p>Status: <span className={`status-${seeker.status}`}>{seeker.status}</span></p>
                  )}
                  
                  {seeker.resume && (
                    <a href={`http://localhost:5000/uploads/${seeker.resume}`} target="_blank" rel="noreferrer" className="resume-link">
                      📄 View Resume
                    </a>
                  )}

                  {seeker.status === 'not_requested' && (
                    <button 
                      onClick={() => handleSendRequest(seeker.id)}
                      className="btn-send-request"
                    >
                      📨 Send Request
                    </button>
                  )}

                  {seeker.status === 'pending' && (
                    <div className="actions">
                      <button 
                        onClick={() => handleRequestStatus(seeker.request_id, 'accepted')}
                        className="btn-accept"
                      >
                        ✅ Accept
                      </button>
                      <button 
                        onClick={() => handleRequestStatus(seeker.request_id, 'declined')}
                        className="btn-decline"
                      >
                        ❌ Decline
                      </button>
                    </div>
                  )}

                  {seeker.status === 'accepted' && (
                    <button onClick={() => handleChat(seeker.id)} className="btn-chat">
                      💬 Chat
                    </button>
                  )}

                  {seeker.status === 'declined' && (
                    <button 
                      onClick={() => handleSendRequest(seeker.id)}
                      className="btn-send-request"
                    >
                      🔄 Send Again
                    </button>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">👥</div>
              <h3>No Job Seekers Yet</h3>
              <p>Job seekers who select your agency will appear here.</p>
              <p>Share your agency details with job seekers to get started!</p>
              <div className="info-box">
                <strong>Your Agency ID:</strong> {user?.id}
              </div>
            </div>
          )}
        </div>
        </>
      ) : (
        <>
          <div className="admin-contact-section">
            <div className="admin-card">
              <div className="admin-icon">👑</div>
              <div className="admin-info">
                <h3>Need Help?</h3>
                <p>Contact Admin for support and assistance</p>
              </div>
              <button 
                onClick={() => navigate('/jobseeker/chat/5')} 
                className="btn-chat-admin"
              >
                💬 Chat with Admin
              </button>
            </div>
          </div>

          {profile && (
            <div className="profile-section">
              <div className="profile-card">
                <h3>👤 My Profile</h3>
                {profile.profile_image && (
                  <img 
                    src={`http://localhost:5000/uploads/${profile.profile_image}`} 
                    alt="Profile" 
                    className="profile-image"
                  />
                )}
                <div className="profile-details">
                  <div className="profile-row">
                    <strong>Name:</strong> {profile.first_name} {profile.last_name}
                  </div>
                  <div className="profile-row">
                    <strong>Email:</strong> {profile.email}
                  </div>
                  <div className="profile-row">
                    <strong>Phone:</strong> {profile.phone}
                  </div>
                  <div className="profile-row">
                    <strong>Gender:</strong> {profile.gender}
                  </div>
                  <div className="profile-row">
                    <strong>User Type:</strong> <span className="badge job-seeker">{profile.user_type}</span>
                  </div>
                  {profile.hobbies && profile.hobbies.length > 0 && (
                    <div className="profile-row">
                      <strong>Hobbies:</strong> {profile.hobbies.join(', ')}
                    </div>
                  )}
                  {profile.resume && (
                    <div className="profile-row">
                      <strong>Resume:</strong> 
                      <a href={`http://localhost:5000/uploads/${profile.resume}`} target="_blank" rel="noreferrer" className="resume-link">
                        📄 View Resume
                      </a>
                    </div>
                  )}
                  <div className="profile-row">
                    <strong>Member Since:</strong> {new Date(profile.created_at).toLocaleDateString()}
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="content">
            <h3>All Agencies</h3>
          {data && data.length > 0 ? (
            <div className="cards">
              {data.map((agency) => (
                <div key={agency.id} className="card">
                  {agency.profile_image && (
                    <img src={`http://localhost:5000/uploads/${agency.profile_image}`} alt="Profile" />
                  )}
                  <h4>{agency.first_name} {agency.last_name}</h4>
                  <p>Email: {agency.email}</p>
                  <p>Phone: {agency.phone}</p>
                  
                  {agency.status !== 'not_requested' && (
                    <p>Status: <span className={`status-${agency.status}`}>{agency.status}</span></p>
                  )}

                  {agency.status === 'not_requested' && (
                    <button 
                      onClick={() => handleSendRequestToAgency(agency.id)}
                      className="btn-send-request"
                    >
                      📨 Send Request
                    </button>
                  )}

                  {agency.status === 'pending' && (
                    <div className="pending-message">
                      <p>⏳ Waiting for agency response...</p>
                    </div>
                  )}

                  {agency.status === 'accepted' && (
                    <button onClick={() => handleChat(agency.id)} className="btn-chat">
                      💬 Chat with Agency
                    </button>
                  )}

                  {agency.status === 'declined' && (
                    <button 
                      onClick={() => handleSendRequestToAgency(agency.id)}
                      className="btn-send-request"
                    >
                      🔄 Send Again
                    </button>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">🏢</div>
              <h3>No Agencies Available</h3>
              <p>There are no agencies registered yet.</p>
              <p>Check back later for opportunities!</p>
            </div>
          )}
        </div>
        </>
      )}
    </div>
  );
}

export default Dashboard;
