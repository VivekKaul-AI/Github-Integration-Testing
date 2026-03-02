from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from typing import Optional
from status_data import get_status
from room_availability import (
    submit_booking,
    get_available_rooms,
    check_availability,
    get_user_bookings,
    cancel_booking
)

app = FastAPI()

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request models
class BookingRequest(BaseModel):
    name: str
    email: EmailStr
    phone: str
    room_id: str
    date: str
    start_time: str
    end_time: str
    purpose: Optional[str] = None
    special_requirements: Optional[str] = None

class AvailabilityCheck(BaseModel):
    room_id: str
    date: str
    start_time: str
    end_time: str

class CancellationRequest(BaseModel):
    booking_id: str
    email: EmailStr

@app.get("/status")
def read_status():
    return get_status()

@app.get("/rooms")
def list_rooms():
    """Get all available rooms with their details."""
    return get_available_rooms()

@app.post("/booking/check-availability")
def check_room_availability(availability: AvailabilityCheck):
    """Check if a room is available for the requested time slot."""
    is_available = check_availability(
        availability.room_id,
        availability.date,
        availability.start_time,
        availability.end_time
    )
    return {
        "available": is_available,
        "room_id": availability.room_id,
        "date": availability.date,
        "start_time": availability.start_time,
        "end_time": availability.end_time
    }

@app.post("/booking/submit")
def create_booking(booking: BookingRequest):
    """Submit a new booking request for a private room."""
    result = submit_booking(
        name=booking.name,
        email=booking.email,
        phone=booking.phone,
        room_id=booking.room_id,
        date=booking.date,
        start_time=booking.start_time,
        end_time=booking.end_time,
        purpose=booking.purpose,
        special_requirements=booking.special_requirements
    )
    
    if not result["success"]:
        raise HTTPException(status_code=400, detail=result)
    
    return result

@app.get("/booking/my-bookings/{email}")
def get_my_bookings(email: str):
    """Get all bookings for a specific user."""
    bookings = get_user_bookings(email)
    return {
        "email": email,
        "bookings": bookings,
        "count": len(bookings)
    }

@app.post("/booking/cancel")
def cancel_user_booking(cancellation: CancellationRequest):
    """Cancel an existing booking."""
    result = cancel_booking(cancellation.booking_id, cancellation.email)
    
    if not result["success"]:
        raise HTTPException(status_code=400, detail=result)
    
    return result
