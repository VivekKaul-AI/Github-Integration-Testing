# app.py
# Main Flask app. Adds /api/book-room endpoint and integrates booking logic.

from flask import Flask, request, jsonify
from booking import handle_booking_request

app = Flask(__name__)

@app.route('/api/book-room', methods=['POST'])
def book_room():
    data = request.get_json()
    result = handle_booking_request(data)
    if result.get('success'):
        return jsonify({'message': result.get('message')}), 200
    else:
        return jsonify({'error': '; '.join(result.get('errors', []))}), 400

# ...existing endpoints...

if __name__ == '__main__':
    app.run(debug=True)
