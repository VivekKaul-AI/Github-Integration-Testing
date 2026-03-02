"""
Room Availability Service
Handles room availability checks and booking submissions.
This is a stub implementation - integrate with actual room management system.
"""

from datetime import datetime
from typing import Dict, List, Optional
import random

# Mock room data
AVAILABLE_ROOMS = {
    "room_001": {"name": "Conference Room A", "capacity": 10, "amenities": ["projector", "whiteboard"]},
    "room_002": {"name": "Conference Room B", "capacity": 6, "amenities": ["tv", "whiteboard"]},
    "room_003": {"name": "Private Office 1", "capacity": 4, "amenities": ["desk", "chairs"]},
    "room_004": {"name": "Private Office 2", "capacity": 2, "amenities": ["desk", "phone"]},
}

# Mock bookings storage (in-memory for now)
bookings_db: List[Dict] = []


def check_availability(room_id: str, date: str, start_time: str, end_time: str) -> bool:
    """
    Check if a room is available for the requested time slot.
    
    Args:
        room_id: Unique identifier for the room
        date: Date in YYYY-MM-DD format
        start_time: Start time in HH:MM format
        end_time: End time in HH:MM format
    
    Returns:
        True if room is available, False otherwise
    """
    # Check if room exists
    if room_id not in AVAILABLE_ROOMS:
        return False
    
    # Check for conflicting bookings
    for booking in bookings_db:
        if (booking["room_id"] == room_id and 
            booking["date"] == date and
            booking["status"] == "confirmed"):
            # Check for time overlap
            if not (end_time <= booking["start_time"] or start_time >= booking["end_time"]):
                return False
    
    return True


def get_available_rooms() -> Dict[str, Dict]:
    """
    Get list of all available rooms with their details.
    
    Returns:
        Dictionary of room IDs and their information
    """
    return AVAILABLE_ROOMS


def submit_booking(
    name: str,
    email: str,
    phone: str,
    room_id: str,
    date: str,
    start_time: str,
    end_time: str,
    purpose: Optional[str] = None,
    special_requirements: Optional[str] = None
) -> Dict:
    """
    Submit a booking request for a private room.
    
    Args:
        name: Name of the person making the booking
        email: Contact email
        phone: Contact phone number
        room_id: ID of the room to book
        date: Date in YYYY-MM-DD format
        start_time: Start time in HH:MM format
        end_time: End time in HH:MM format
        purpose: Purpose of the booking (optional)
        special_requirements: Any special requirements (optional)
    
    Returns:
        Dictionary with booking confirmation details or error
    """
    # Validate room exists
    if room_id not in AVAILABLE_ROOMS:
        return {
            "success": False,
            "error": "Invalid room ID",
            "message": "The selected room does not exist."
        }
    
    # Check availability
    if not check_availability(room_id, date, start_time, end_time):
        return {
            "success": False,
            "error": "Room not available",
            "message": f"Room {AVAILABLE_ROOMS[room_id]['name']} is not available for the selected time slot."
        }
    
    # Generate booking ID
    booking_id = f"BK{datetime.now().strftime('%Y%m%d%H%M%S')}{random.randint(1000, 9999)}"
    
    # Create booking record
    booking = {
        "booking_id": booking_id,
        "name": name,
        "email": email,
        "phone": phone,
        "room_id": room_id,
        "room_name": AVAILABLE_ROOMS[room_id]["name"],
        "date": date,
        "start_time": start_time,
        "end_time": end_time,
        "purpose": purpose,
        "special_requirements": special_requirements,
        "status": "confirmed",
        "created_at": datetime.now().isoformat()
    }
    
    # Store booking
    bookings_db.append(booking)
    
    return {
        "success": True,
        "booking_id": booking_id,
        "message": "Booking confirmed successfully!",
        "booking_details": booking
    }


def get_user_bookings(email: str) -> List[Dict]:
    """
    Get all bookings for a specific user by email.
    
    Args:
        email: Email address of the user
    
    Returns:
        List of bookings for the user
    """
    return [booking for booking in bookings_db if booking["email"] == email]


def cancel_booking(booking_id: str, email: str) -> Dict:
    """
    Cancel a booking.
    
    Args:
        booking_id: ID of the booking to cancel
        email: Email of the user (for verification)
    
    Returns:
        Dictionary with cancellation result
    """
    for booking in bookings_db:
        if booking["booking_id"] == booking_id:
            if booking["email"] != email:
                return {
                    "success": False,
                    "error": "Unauthorized",
                    "message": "You are not authorized to cancel this booking."
                }
            
            if booking["status"] == "cancelled":
                return {
                    "success": False,
                    "error": "Already cancelled",
                    "message": "This booking has already been cancelled."
                }
            
            booking["status"] = "cancelled"
            booking["cancelled_at"] = datetime.now().isoformat()
            
            return {
                "success": True,
                "message": "Booking cancelled successfully.",
                "booking_id": booking_id
            }
    
    return {
        "success": False,
        "error": "Not found",
        "message": "Booking not found."
    }
