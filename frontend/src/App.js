import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Register from './pages/Register';
import VerifyOTP from './pages/VerifyOTP';
import SetPassword from './pages/SetPassword';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';
import AdminChat from './pages/AdminChat';
import AgencyChat from './pages/AgencyChat';
import JobSeekerChat from './pages/JobSeekerChat';
import './App.css';

function App() {
  const isAuthenticated = () => {
    return localStorage.getItem('token') !== null;
  };

  const PrivateRoute = ({ children }) => {
    return isAuthenticated() ? children : <Navigate to="/login" />;
  };

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Navigate to="/register" />} />
          <Route path="/register" element={<Register />} />
          <Route path="/verify-otp" element={<VerifyOTP />} />
          <Route path="/set-password" element={<SetPassword />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/admin" element={<PrivateRoute><AdminDashboard /></PrivateRoute>} />
          <Route path="/admin/chat/:userId" element={<PrivateRoute><AdminChat /></PrivateRoute>} />
          <Route path="/agency/chat/:userId" element={<PrivateRoute><AgencyChat /></PrivateRoute>} />
          <Route path="/jobseeker/chat/:userId" element={<PrivateRoute><JobSeekerChat /></PrivateRoute>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
