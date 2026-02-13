import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

function BookingForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');

  const handleBooking = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await api.post('/bookings', {
        slotId: id,
        startTime,
        endTime
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Booking confirmed!');
      navigate('/');
    } catch (err) {
      alert('Error booking slot');
    }
  };

  return (
    <form onSubmit={handleBooking}>
      <h2>Book Slot</h2>
      <input type="datetime-local" value={startTime}
        onChange={(e) => setStartTime(e.target.value)} />
      <input type="datetime-local" value={endTime}
        onChange={(e) => setEndTime(e.target.value)} />
      <button type="submit">Confirm Booking</button>
    </form>
  );
}

export default BookingForm;
