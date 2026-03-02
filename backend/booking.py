# booking.py
# Handles booking request logic for private room bookings

from datetime import datetime

class BookingRequest:
    def __init__(self, name, email, datetime_str, room, special):
        self.name = name
        self.email = email
        self.datetime_str = datetime_str
        self.room = room
        self.special = special
        self.errors = []
        self.booking_time = None
        self.validate()

    def validate(self):
        if not self.name:
            self.errors.append('Name is required.')
        if not self.email or '@' not in self.email:
            self.errors.append('Valid email is required.')
        try:
            self.booking_time = datetime.fromisoformat(self.datetime_str)
        except Exception:
            self.errors.append('Invalid date/time format.')
        # Add more validation as needed

    def is_valid(self):
        return len(self.errors) == 0

    def process(self):
        # Stub: Check room availability, save booking, etc.
        # For now, just return a success message if valid
        if not self.is_valid():
            return {'success': False, 'errors': self.errors}
        # Simulate booking success
        return {'success': True, 'message': f'Booking confirmed for {self.name} on {self.booking_time.strftime("%Y-%m-%d %H:%M")}.'}

# Helper function for Flask endpoint

def handle_booking_request(data):
    req = BookingRequest(
        name=data.get('name'),
        email=data.get('email'),
        datetime_str=data.get('datetime'),
        room=data.get('room'),
        special=data.get('special')
    )
    return req.process()
