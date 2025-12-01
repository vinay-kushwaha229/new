import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminAPI } from '../services/api';
import './AdminDashboard.css';

function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('stats');
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [requests, setRequests] = useState([]);
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

  const fetchData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'stats') {
        const response = await adminAPI.getStats();
        setStats(response.data);
      } else if (activeTab === 'users') {
        const response = await adminAPI.getAllUsers();
        setUsers(response.data);
      } else if (activeTab === 'requests') {
        const response = await adminAPI.getAllRequests();
        setRequests(response.data);
      } else if (activeTab === 'chats') {
        const response = await adminAPI.getAllChats();
        setChats(response.data);
      }
    } catch (error) {
      console.error('Failed to fetch data:', error);
      if (error.response?.status === 403) {
        alert('Access denied. Admin only.');
        navigate('/dashboard');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await adminAPI.deleteUser(userId);
        alert('User deleted successfully');
        fetchData();
      } catch (error) {
        alert('Failed to delete user');
      }
    }
  };

  const handleChatWithUser = (userId) => {
    navigate(`/admin/chat/${userId}`);
  };

  const handleViewUser = (user) => {
    setSelectedUser(user);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedUser(null);
  };

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <h2>👑 Admin Dashboard</h2>
        <button onClick={handleLogout} className="btn-logout">Logout</button>
      </div>

      <div className="admin-tabs">
        <button 
          className={activeTab === 'stats' ? 'active' : ''} 
          onClick={() => setActiveTab('stats')}
        >
          📊 Statistics
        </button>
        <button 
          className={activeTab === 'users' ? 'active' : ''} 
          onClick={() => setActiveTab('users')}
        >
          👥 Users
        </button>
        <button 
          className={activeTab === 'requests' ? 'active' : ''} 
          onClick={() => setActiveTab('requests')}
        >
          📋 Requests
        </button>
        <button 
          className={activeTab === 'chats' ? 'active' : ''} 
          onClick={() => setActiveTab('chats')}
        >
          💬 Chats
        </button>
      </div>

      <div className="admin-content">
        {loading ? (
          <div className="loading">Loading...</div>
        ) : (
          <>
            {activeTab === 'stats' && stats && (
              <div className="stats-grid">
                <div className="stat-card">
                  <h3>{stats.totalUsers}</h3>
                  <p>Total Users</p>
                </div>
                <div className="stat-card">
                  <h3>{stats.totalAgencies}</h3>
                  <p>Agencies</p>
                </div>
                <div className="stat-card">
                  <h3>{stats.totalJobSeekers}</h3>
                  <p>Job Seekers</p>
                </div>
                <div className="stat-card">
                  <h3>{stats.totalRequests}</h3>
                  <p>Total Requests</p>
                </div>
                <div className="stat-card">
                  <h3>{stats.pendingRequests}</h3>
                  <p>Pending Requests</p>
                </div>
                <div className="stat-card">
                  <h3>{stats.acceptedRequests}</h3>
                  <p>Accepted Requests</p>
                </div>
                <div className="stat-card">
                  <h3>{stats.totalMessages}</h3>
                  <p>Total Messages</p>
                </div>
              </div>
            )}

            {activeTab === 'users' && (
              <div className="users-table">
                <table>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Type</th>
                      <th>Verified</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map(user => (
                      <tr key={user.id}>
                        <td>{user.id}</td>
                        <td>{user.first_name} {user.last_name}</td>
                        <td>{user.email}</td>
                        <td>{user.phone}</td>
                        <td><span className={`badge ${user.user_type.toLowerCase().replace(' ', '-')}`}>{user.user_type}</span></td>
                        <td>{user.is_verified ? '✅' : '❌'}</td>
                        <td className="action-buttons">
                          <button onClick={() => handleViewUser(user)} className="btn-view-small" title="View Details">👁️</button>
                          <button onClick={() => handleChatWithUser(user.id)} className="btn-chat-small" title="Chat">💬</button>
                          <button onClick={() => handleDeleteUser(user.id)} className="btn-delete-small" title="Delete">🗑️</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'requests' && (
              <div className="requests-table">
                <table>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Job Seeker</th>
                      <th>Agency</th>
                      <th>Status</th>
                      <th>Created</th>
                    </tr>
                  </thead>
                  <tbody>
                    {requests.map(request => (
                      <tr key={request.id}>
                        <td>{request.id}</td>
                        <td>{request.job_seeker_name} {request.job_seeker_lastname}</td>
                        <td>{request.agency_name} {request.agency_lastname}</td>
                        <td><span className={`status-${request.status}`}>{request.status}</span></td>
                        <td>{new Date(request.created_at).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'chats' && (
              <div className="chats-list">
                {chats.map(chat => (
                  <div key={chat.id} className="chat-item">
                    <div className="chat-info">
                      <strong>{chat.sender_name} {chat.sender_lastname}</strong> → {chat.receiver_name} {chat.receiver_lastname}
                    </div>
                    <div className="chat-message">{chat.message}</div>
                    <div className="chat-time">{new Date(chat.created_at).toLocaleString()}</div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {showModal && selectedUser && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>×</button>
            <h2>User Details</h2>
            <div className="user-details">
              {selectedUser.profile_image && (
                <img 
                  src={`http://localhost:5000/uploads/${selectedUser.profile_image}`} 
                  alt="Profile" 
                  className="modal-profile-image"
                />
              )}
              <div className="detail-row">
                <strong>Name:</strong> {selectedUser.first_name} {selectedUser.last_name}
              </div>
              <div className="detail-row">
                <strong>Email:</strong> {selectedUser.email}
              </div>
              <div className="detail-row">
                <strong>Phone:</strong> {selectedUser.phone}
              </div>
              <div className="detail-row">
                <strong>Gender:</strong> {selectedUser.gender}
              </div>
              <div className="detail-row">
                <strong>User Type:</strong> <span className={`badge ${selectedUser.user_type.toLowerCase().replace(' ', '-')}`}>{selectedUser.user_type}</span>
              </div>
              <div className="detail-row">
                <strong>Verified:</strong> {selectedUser.is_verified ? '✅ Yes' : '❌ No'}
              </div>
              <div className="detail-row">
                <strong>Hobbies:</strong> {selectedUser.hobbies?.join(', ') || 'None'}
              </div>
              {selectedUser.resume && (
                <div className="detail-row">
                  <strong>Resume:</strong> 
                  <a href={`http://localhost:5000/uploads/${selectedUser.resume}`} target="_blank" rel="noreferrer" className="resume-link">
                    📄 View Resume
                  </a>
                </div>
              )}
              <div className="detail-row">
                <strong>Registered:</strong> {new Date(selectedUser.created_at).toLocaleDateString()}
              </div>
              <div className="modal-actions">
                <button onClick={() => { closeModal(); handleChatWithUser(selectedUser.id); }} className="btn-modal-chat">
                  💬 Chat with User
                </button>
                <button onClick={() => { closeModal(); handleDeleteUser(selectedUser.id); }} className="btn-modal-delete">
                  🗑️ Delete User
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
