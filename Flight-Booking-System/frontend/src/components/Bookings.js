import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Bookings = () => {
  const [myBookings, setMyBookings] = useState([]);

  useEffect(() => {
    const fetchMyBookings = async () => {
      const token = localStorage.getItem('token');
      try {
        const res = await axios.get('http://localhost:5000/api/bookings/my-bookings', {
          headers: { 'x-auth-token': token }
        });
        setMyBookings(res.data);
      } catch (err) {
        console.error("Error fetching bookings");
      }
    };
    fetchMyBookings();
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h2>My Booking History</h2>
      {myBookings.length === 0 ? <p>No bookings found.</p> : (
        myBookings.map(b => (
          <div key={b._id} style={{ border: '1px solid #ddd', margin: '10px', padding: '10px', borderRadius: '5px' }}>
            <p><strong>Flight:</strong> {b.flight?.flightNumber}</p>
            <p><strong>Route:</strong> {b.flight?.from} to {b.flight?.to}</p>
            <p><strong>Seats Reserved:</strong> {b.seatsBooked}</p>
            <p><strong>Status:</strong> {b.status}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default Bookings;