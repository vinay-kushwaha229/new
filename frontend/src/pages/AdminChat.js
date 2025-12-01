import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import io from 'socket.io-client';
import { chatAPI, adminAPI } from '../services/api';
import './AdminChat.css';

function AdminChat() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [currentUser, setCurrentUser] = useState(null);
  const [otherUser, setOtherUser] = useState(null);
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
    fetchOtherUser();

    return () => newSocket.close();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const fetchOtherUser = async () => {
    try {
      const response = await adminAPI.getAllUsers();
      const user = response.data.find(u => u.id === parseInt(userId));
      setOtherUser(user);
    } catch (error) {
      console.error('Failed to fetch user:', error);
    }
  };

  const fetchChatHistory = async () => {
    try {
      const response = await chatAPI.getChatHistory(userId);
      setMessages(response.data);
    } catch (error) {
      console.error('Failed to fetch chat history:', error);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    try {
      const response = await adminAPI.sendMessage({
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
    <div className="admin-chat-container">
      <div className="admin-chat-header">
        <button onClick={() => navigate('/admin')} className="btn-back">← Back to Admin</button>
        <div className="chat-user-info">
          <h3>Chat with {otherUser ? `${otherUser.first_name} ${otherUser.last_name}` : 'User'}</h3>
          {otherUser && (
            <span className="user-type-badge">{otherUser.user_type}</span>
          )}
        </div>
      </div>
      
      <div className="admin-messages-container">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`message ${msg.sender_id === currentUser?.id ? 'sent' : 'received'}`}
          >
            <div className="message-content">{msg.message}</div>
            <div className="message-time">
              {new Date(msg.created_at).toLocaleTimeString()}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSendMessage} className="admin-message-input">
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type a message as admin..."
        />
        <button type="submit" className="btn-send">Send</button>
      </form>
    </div>
  );
}

export default AdminChat;
