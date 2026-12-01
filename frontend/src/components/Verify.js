import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Verify = () => {
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const navigate = useNavigate();

  const handleVerify = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/auth/verify', { email, code });
      alert('Email verified successfully!');
      navigate('/login'); 
    } catch (err) {
      alert(err.response?.data?.message || 'Verification failed'); 
    }
  };

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h2>Account Verification</h2>
      <p>Please enter the 6-digit code sent to your email</p>
      <form onSubmit={handleVerify}>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required /><br/><br/>
        <input type="text" placeholder="6-digit Code" value={code} onChange={(e) => setCode(e.target.value)} required /><br/><br/>
        <button type="submit">Verify Account</button>
      </form>
    </div>
  );
};

export default Verify;