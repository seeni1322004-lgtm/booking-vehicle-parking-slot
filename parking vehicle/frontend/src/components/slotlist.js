import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Link } from 'react-router-dom';

function SlotList() {
  const [slots, setSlots] = useState([]);

  useEffect(() => {
    api.get('/slots').then(res => setSlots(res.data));
  }, []);

  return (
    <div>
      <h2>Available Parking Slots</h2>
      <ul>
        {slots.map(slot => (
          <li key={slot._id}>
            {slot.location} - Slot {slot.slotNumber} - ₹{slot.pricePerHour}/hr
            {slot.isAvailable ? (
              <Link to={`/book/${slot._id}`}>Book Now</Link>
            ) : (
              <span>Not Available</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SlotList;
