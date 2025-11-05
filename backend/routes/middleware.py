from functools import wraps
from flask import request, jsonify, current_app
import jwt
from db import get_db_connection

def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = None
        if 'Authorization' in request.headers:
            # Expected Header format: "Bearer <token>"
            token = request.headers['Authorization'].split(" ")[1]

        if not token:
            return jsonify({'error': 'Authentication Token is missing!'}), 401

        try:
            # Decode the token using the app's SECRET_KEY
            data = jwt.decode(token, current_app.config['SECRET_KEY'], algorithms=["HS256"])
            
            # Fetch the user from the database
            conn = get_db_connection()
            cur = conn.cursor(dictionary=True)
            cur.execute("SELECT id, username, email FROM users WHERE id=%s", (data['user_id'],))
            current_user = cur.fetchone()
            cur.close()
            conn.close()

            if not current_user:
                 return jsonify({'error': 'User not found!'}), 401
        
        except jwt.ExpiredSignatureError:
            return jsonify({'error': 'Token has expired!'}), 401
        except jwt.InvalidTokenError:
            return jsonify({'error': 'Invalid Token!'}), 401

        # Pass the user object to the decorated function
        return f(current_user, *args, **kwargs)

    return decorated