# Code Generation Status Page

A simple, responsive React status page for monitoring code generation jobs with integrated private room booking functionality.

## Features

### Status Monitoring
- Prominent header: **Code Generation Status**
- Central status area with:
  - Spinner for in-progress
  - Green checkmark for success
  - Red cross for failure
  - Color-coded status text
- Optional details/logs section below status
- **Refresh Status** button
- Footer with documentation link
- Responsive, accessible design

### Private Room Booking
- **NEW:** Full-featured room booking system
- Real-time availability checking
- Multiple room options with capacity and amenities
- Booking confirmation with unique booking ID
- User-friendly form with validation
- Email notifications support (integration pending)

## Layout & User Interaction

### Status Page
- Status is fetched from the `/status` endpoint on load and when the user clicks **Refresh Status**.
- Status area updates with spinner/checkmark/cross and color-coded text:
  - **In Progress**: Blue spinner, blue text
  - **Success**: Green checkmark, green text
  - **Failure**: Red cross, red text
- If available, details/logs are shown below the status.
- Errors in fetching status are shown in the status area with a red cross.
- Footer contains a link to documentation.

### Booking Page
- Select from available private rooms
- Enter contact information (name, email, phone)
- Choose date and time slot
- Check real-time availability before booking
- Optional fields for purpose and special requirements
- Instant booking confirmation with booking ID

## Running the App

### Prerequisites
- Node.js (v14 or higher)
- Python 3.8 or higher
- pip (Python package manager)

### Backend Setup
1. Navigate to the backend directory:
   ```sh
   cd backend
   ```

2. Install Python dependencies:
   ```sh
   pip install -r requirements.txt
   ```

3. Start the FastAPI server:
   ```sh
   uvicorn main:app --reload --port 8000
   ```

The backend API will be available at [http://localhost:8000](http://localhost:8000)

### Frontend Setup
1. Install dependencies from the project root:
   ```sh
   npm install
   ```

2. Start the development server:
   ```sh
   npm start
   ```

3. The app will open at [http://localhost:3000](http://localhost:3000)

## API Endpoints

### Status Endpoints
- **GET** `/status` - Get current code generation status

### Room Booking Endpoints
- **GET** `/rooms` - List all available rooms with details
- **POST** `/booking/check-availability` - Check if a room is available
  ```json
  {
    "room_id": "room_001",
    "date": "2026-03-15",
    "start_time": "10:00",
    "end_time": "12:00"
  }
  ```
- **POST** `/booking/submit` - Submit a new booking request
  ```json
  {
    "name": "John Doe",
    "email": "john.doe@example.com",
    "phone": "+1 (555) 123-4567",
    "room_id": "room_001",
    "date": "2026-03-15",
    "start_time": "10:00",
    "end_time": "12:00",
    "purpose": "Team meeting",
    "special_requirements": "Projector needed"
  }
  ```
- **GET** `/booking/my-bookings/{email}` - Get all bookings for a user
- **POST** `/booking/cancel` - Cancel an existing booking
  ```json
  {
    "booking_id": "BK202603151230001234",
    "email": "john.doe@example.com"
  }
  ```

## Integration Notes

### Status Monitoring
- The app expects a backend `/status` endpoint that returns JSON:
  ```json
  {
    "status": "in_progress" | "success" | "failure",
    "details": "...optional log or details..."
  }
  ```

### Room Booking System
- Room availability is checked in real-time against existing bookings
- Bookings are currently stored in-memory (implement persistent storage for production)
- Integration hooks available for email notifications
- Booking IDs are unique and follow the format: `BK{timestamp}{random}`

## File Structure
```
├── backend/
│   ├── main.py                          # FastAPI application with all endpoints
│   ├── status_data.py                   # Status data provider
│   ├── room_availability.py             # Room booking logic and data
│   └── requirements.txt                 # Python dependencies
├── frontend/
│   └── src/
│       ├── components/
│       │   ├── StatusPage.jsx           # Status monitoring component
│       │   └── PrivateRoomBookingForm.jsx  # Room booking component
│       ├── styles/
│       │   ├── StatusPage.css
│       │   └── BookingForm.css
│       ├── App.jsx                      # Main app with navigation
│       └── index.js                     # Entry point
├── src/                                 # Alternative frontend location
│   ├── components/
│   │   ├── StatusPage.jsx
│   │   └── PrivateRoomBookingForm.jsx
│   ├── styles/
│   │   ├── StatusPage.css
│   │   └── BookingForm.css
│   ├── App.jsx
│   ├── App.css
│   └── index.js
├── package.json                         # Node.js dependencies
└── README.md                            # This file
```

## Available Rooms
The system includes the following rooms (configurable in `backend/room_availability.py`):
- **Conference Room A** - Capacity: 10, Amenities: Projector, Whiteboard
- **Conference Room B** - Capacity: 6, Amenities: TV, Whiteboard
- **Private Office 1** - Capacity: 4, Amenities: Desk, Chairs
- **Private Office 2** - Capacity: 2, Amenities: Desk, Phone

## Future Enhancements
- Persistent database storage for bookings
- Email notifications for booking confirmations and reminders
- User authentication and authorization
- Recurring bookings
- Admin panel for room management
- Calendar view for availability
- Integration with Outlook/Google Calendar

## Troubleshooting

### Backend Issues
- **CORS errors**: Ensure the FastAPI backend is running on port 8000
- **Module not found**: Run `pip install -r requirements.txt` in the backend directory

### Frontend Issues
- **API connection errors**: Verify the backend is running at http://localhost:8000
- **Build errors**: Delete `node_modules` and run `npm install` again

## Support
For assistance with bookings or technical issues, please contact:
- Email: support@example.com
- Documentation: [Link to docs]
