import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', formData);
      localStorage.setItem('token', res.data.token); 
      alert('Login successful!');
      navigate('/'); // Go to Home Page 
    } catch (err) {
      alert(err.response?.data?.message || 'Login failed'); // Error handling 
    }
  };

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h2>User Login</h2>
      <form onSubmit={handleLogin}>
        <input type="email" placeholder="Email" onChange={(e) => setFormData({...formData, email: e.target.value})} required /><br/><br/>
        <input type="password" placeholder="Password" onChange={(e) => setFormData({...formData, password: e.target.value})} required /><br/><br/>
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;