# Full Stack Python (Flask) + React App

## Backend (Flask)

### Setup
1. Open a terminal and navigate to the `backend` directory:
   ```sh
   cd backend
   ```
2. Install dependencies:
   ```sh
   pip install -r requirements.txt
   ```
3. Run the backend server:
   ```sh
   python app.py
   ```
   The backend will be available at `http://localhost:5000`.

## Frontend (React)

### Setup
1. Open a new terminal and navigate to the `frontend` directory:
   ```sh
   cd frontend
   ```
2. Install dependencies:
   ```sh
   npm install react react-dom serve
   ```
3. Start the frontend server:
   ```sh
   npm start
   ```
   The frontend will be available at `http://localhost:3000` (or the port shown in the terminal).

## Usage
- Open the frontend in your browser. It will display the backend status fetched from the Flask API.
- Make sure the backend is running before starting the frontend.

## Notes
- CORS is enabled in the backend for local development.
- For production, consider using a proper web server (e.g., Gunicorn for Flask, Nginx for static files).
- You can extend the backend API and frontend UI as needed.

---

**Status:** User-ready. Follow the instructions above to run the app.
