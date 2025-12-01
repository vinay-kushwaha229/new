import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import io from 'socket.io-client';
import { chatAPI } from '../services/api';
import './AgencyChat.css';

function AgencyChat() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [currentUser, setCurrentUser] = useState(null);
  const [jobSeekerName, setJobSeekerName] = useState('');
  const messagesEndRef = useRef(null);
  const socketRef = useRef(null);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    setCurrentUser(user);
    
    const token = localStorage.getItem('token');
    const newSocket = io('http://localhost:5000', {
      auth: { token }
    });
    
    socketRef.current = newSocket;
    
    newSocket.on('newMessage', (message) => {
      console.log('📨 New message received:', message);
      
      // Check if message is part of this conversation
      const isPartOfConversation = 
        (message.sender_id === user?.id && message.receiver_id === parseInt(userId)) ||
        (message.sender_id === parseInt(userId) && message.receiver_id === user?.id);
      
      if (isPartOfConversation) {
        console.log('✅ Adding message to chat');
        setMessages(prev => [...prev, message]);
      }
    });

    fetchChatHistory();

    return () => newSocket.close();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const fetchChatHistory = async () => {
    try {
      const response = await chatAPI.getChatHistory(userId);
      setMessages(response.data);
      
      if (response.data.length > 0) {
        setJobSeekerName('Job Seeker');
      }
    } catch (error) {
      console.error('Failed to fetch chat history:', error);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    try {
      const response = await chatAPI.sendMessage({
        receiverId: userId,
        message: newMessage
      });
      setMessages(prev => [...prev, response.data]);
      setNewMessage('');
    } catch (error) {
      alert('Failed to send message');
    }
  };

  return (
    <div className="agency-chat-container">
      <div className="agency-chat-header">
        <button onClick={() => navigate('/dashboard')} className="btn-back">← Back</button>
        <div className="chat-info">
          <h3>🏢 Chat with {jobSeekerName || 'Job Seeker'}</h3>
          <span className="online-status">● Online</span>
        </div>
      </div>
      
      <div className="agency-messages-container">
        {messages.length === 0 ? (
          <div className="no-messages">
            <div className="no-messages-icon">💬</div>
            <p>No messages yet. Start the conversation!</p>
          </div>
        ) : (
          messages.map((msg, index) => (
            <div
              key={index}
              className={`message ${msg.sender_id === currentUser?.id ? 'sent' : 'received'}`}
            >
              <div className="message-content">{msg.message}</div>
              <div className="message-time">
                {new Date(msg.created_at).toLocaleTimeString()}
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSendMessage} className="agency-message-input">
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type your message..."
        />
        <button type="submit" className="btn-send">Send 📤</button>
      </form>
    </div>
  );
}

export default AgencyChat;
