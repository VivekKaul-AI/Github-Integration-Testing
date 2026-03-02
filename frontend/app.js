// app.js
// Main frontend logic. Integrates BookingForm and displays booking form UI.

// Wait for DOM to load
window.addEventListener('DOMContentLoaded', function() {
  // Render booking form in the designated div
  if (window.BookingForm) {
    new window.BookingForm('booking-form-root');
  }
  // ...existing code...
});

// ...existing code...
