// BookingForm.js
// Booking form component for private room booking
// If using React, this is a functional component. If not, adapt to vanilla JS as needed.

// Check if React is available in the project. If not, this can be adapted to vanilla JS.
// For now, implement as a standalone JS module (vanilla JS, since app.js is unclear).

class BookingForm {
  constructor(rootId) {
    this.root = document.getElementById(rootId);
    this.render();
  }

  render() {
    if (!this.root) return;
    this.root.innerHTML = `
      <form id="booking-form">
        <h2>Book a Private Room</h2>
        <label>Name:<br><input type="text" name="name" required></label><br>
        <label>Email:<br><input type="email" name="email" required></label><br>
        <label>Date & Time:<br><input type="datetime-local" name="datetime" required></label><br>
        <label>Room Preferences:<br><input type="text" name="room" placeholder="Room type or number"></label><br>
        <label>Special Requests:<br><textarea name="special" rows="2"></textarea></label><br>
        <button type="submit">Submit Booking</button>
        <div id="booking-message" style="margin-top:10px;"></div>
      </form>
    `;
    this.attachEvents();
  }

  attachEvents() {
    const form = this.root.querySelector('#booking-form');
    const messageDiv = this.root.querySelector('#booking-message');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      messageDiv.textContent = '';
      const data = {
        name: form.name.value.trim(),
        email: form.email.value.trim(),
        datetime: form.datetime.value,
        room: form.room.value.trim(),
        special: form.special.value.trim()
      };
      // Basic validation
      if (!data.name || !data.email || !data.datetime) {
        messageDiv.textContent = 'Please fill all required fields.';
        return;
      }
      try {
        const res = await fetch('/api/book-room', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        });
        const result = await res.json();
        if (res.ok) {
          messageDiv.textContent = result.message || 'Booking request submitted!';
          form.reset();
        } else {
          messageDiv.textContent = result.error || 'Booking failed.';
        }
      } catch (err) {
        messageDiv.textContent = 'Network error. Please try again.';
      }
    });
  }
}

// Export for use in app.js
window.BookingForm = BookingForm;
