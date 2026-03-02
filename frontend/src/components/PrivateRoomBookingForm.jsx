import React, { useState, useEffect } from 'react';
import '../styles/BookingForm.css';

const PrivateRoomBookingForm = () => {
  const [rooms, setRooms] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    room_id: '',
    date: '',
    start_time: '',
    end_time: '',
    purpose: '',
    special_requirements: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [isCheckingAvailability, setIsCheckingAvailability] = useState(false);
  const [availabilityStatus, setAvailabilityStatus] = useState(null);

  // Fetch available rooms on component mount
  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      const response = await fetch('/rooms');
      const data = await response.json();
      setRooms(Object.entries(data).map(([id, room]) => ({ id, ...room })));
    } catch (error) {
      console.error('Error fetching rooms:', error);
      setMessage({ type: 'error', text: 'Failed to load available rooms.' });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Reset availability status when booking details change
    if (['room_id', 'date', 'start_time', 'end_time'].includes(name)) {
      setAvailabilityStatus(null);
    }
  };

  const checkAvailability = async () => {
    if (!formData.room_id || !formData.date || !formData.start_time || !formData.end_time) {
      setMessage({ type: 'error', text: 'Please fill in room, date, and time fields to check availability.' });
      return;
    }

    setIsCheckingAvailability(true);
    setMessage({ type: '', text: '' });

    try {
      const response = await fetch('/booking/check-availability', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          room_id: formData.room_id,
          date: formData.date,
          start_time: formData.start_time,
          end_time: formData.end_time
        })
      });

      const data = await response.json();
      setAvailabilityStatus(data.available);
      
      if (data.available) {
        setMessage({ type: 'success', text: '✓ Room is available for the selected time slot!' });
      } else {
        setMessage({ type: 'error', text: '✗ Room is not available for the selected time slot. Please choose another time.' });
      }
    } catch (error) {
      console.error('Error checking availability:', error);
      setMessage({ type: 'error', text: 'Failed to check availability. Please try again.' });
    } finally {
      setIsCheckingAvailability(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name || !formData.email || !formData.phone || !formData.room_id || 
        !formData.date || !formData.start_time || !formData.end_time) {
      setMessage({ type: 'error', text: 'Please fill in all required fields.' });
      return;
    }

    // Validate time range
    if (formData.start_time >= formData.end_time) {
      setMessage({ type: 'error', text: 'End time must be after start time.' });
      return;
    }

    setIsSubmitting(true);
    setMessage({ type: '', text: '' });

    try {
      const response = await fetch('/booking/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setMessage({ 
          type: 'success', 
          text: `Booking confirmed! Your booking ID is: ${data.booking_id}` 
        });
        // Reset form
        setFormData({
          name: '',
          email: '',
          phone: '',
          room_id: '',
          date: '',
          start_time: '',
          end_time: '',
          purpose: '',
          special_requirements: ''
        });
        setAvailabilityStatus(null);
      } else {
        setMessage({ 
          type: 'error', 
          text: data.detail?.message || data.message || 'Failed to submit booking. Please try again.' 
        });
      }
    } catch (error) {
      console.error('Error submitting booking:', error);
      setMessage({ type: 'error', text: 'An error occurred. Please try again later.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedRoom = rooms.find(room => room.id === formData.room_id);

  return (
    <div className="booking-form-container">
      <div className="booking-form-card">
        <h1 className="booking-form-title">Private Room Booking</h1>
        <p className="booking-form-subtitle">Reserve a private room for your meeting or event</p>

        {message.text && (
          <div className={`message message-${message.type}`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="booking-form">
          <div className="form-section">
            <h2 className="section-title">Contact Information</h2>
            
            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="John Doe"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="john.doe@example.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="+1 (555) 123-4567"
              />
            </div>
          </div>

          <div className="form-section">
            <h2 className="section-title">Booking Details</h2>
            
            <div className="form-group">
              <label htmlFor="room_id">Select Room *</label>
              <select
                id="room_id"
                name="room_id"
                value={formData.room_id}
                onChange={handleChange}
                required
              >
                <option value="">-- Choose a room --</option>
                {rooms.map(room => (
                  <option key={room.id} value={room.id}>
                    {room.name} (Capacity: {room.capacity})
                  </option>
                ))}
              </select>
            </div>

            {selectedRoom && (
              <div className="room-info">
                <strong>Amenities:</strong> {selectedRoom.amenities.join(', ')}
              </div>
            )}

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="date">Date *</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              <div className="form-group">
                <label htmlFor="start_time">Start Time *</label>
                <input
                  type="time"
                  id="start_time"
                  name="start_time"
                  value={formData.start_time}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="end_time">End Time *</label>
                <input
                  type="time"
                  id="end_time"
                  name="end_time"
                  value={formData.end_time}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="availability-check">
              <button
                type="button"
                onClick={checkAvailability}
                disabled={isCheckingAvailability || !formData.room_id || !formData.date || !formData.start_time || !formData.end_time}
                className="btn btn-secondary"
              >
                {isCheckingAvailability ? 'Checking...' : 'Check Availability'}
              </button>
            </div>

            <div className="form-group">
              <label htmlFor="purpose">Purpose (Optional)</label>
              <input
                type="text"
                id="purpose"
                name="purpose"
                value={formData.purpose}
                onChange={handleChange}
                placeholder="e.g., Team meeting, Client presentation"
              />
            </div>

            <div className="form-group">
              <label htmlFor="special_requirements">Special Requirements (Optional)</label>
              <textarea
                id="special_requirements"
                name="special_requirements"
                value={formData.special_requirements}
                onChange={handleChange}
                rows="3"
                placeholder="Any special setup or equipment needs..."
              />
            </div>
          </div>

          <div className="form-actions">
            <button
              type="submit"
              disabled={isSubmitting || availabilityStatus === false}
              className="btn btn-primary"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Booking Request'}
            </button>
          </div>
        </form>

        <div className="form-footer">
          <p>* Required fields</p>
          <p>For assistance, please contact support@example.com</p>
        </div>
      </div>
    </div>
  );
};

export default PrivateRoomBookingForm;
