import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Home = () => {
  const [flights, setFlights] = useState([]);
  const [search, setSearch] = useState({ from: '', to: '' });

  useEffect(() => {
    const fetchFlights = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/flights');
        setFlights(res.data);
      } catch (err) {
        console.error("Error fetching flights");
      }
    };
    fetchFlights();
  }, []);

  const handleBook = async (flightId) => {
    const token = localStorage.getItem('token');
    if (!token) return alert("Please login first!");

    try {
      await axios.post('http://localhost:5000/api/bookings', 
        { flightId, seatsBooked: 1 },
        { headers: { 'x-auth-token': token } }
      );
      alert("Flight Booked Successfully!");
      window.location.reload(); 
    } catch (err) {
      alert(err.response?.data?.message || "Booking failed");
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Flight Search & Booking</h1>
      <div style={{ marginBottom: '20px' }}>
        <input type="text" placeholder="From" onChange={(e) => setSearch({...search, from: e.target.value})} />
        <input type="text" placeholder="To" onChange={(e) => setSearch({...search, to: e.target.value})} />
        <button>Search (Logic Optional)</button>
      </div>

      <div style={{ display: 'grid', gap: '15px' }}>
        {flights.map(flight => (
          <div key={flight._id} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px' }}>
            <h3>{flight.flightNumber}</h3>
            <p>From: {flight.from} | To: {flight.to}</p>
            <p>Available Seats: <strong>{flight.availableSeats}</strong></p>
            <p>Price: ${flight.price}</p>
            <button onClick={() => handleBook(flight._id)} style={{ backgroundColor: '#007bff', color: 'white', padding: '10px' }}>
              Book Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;