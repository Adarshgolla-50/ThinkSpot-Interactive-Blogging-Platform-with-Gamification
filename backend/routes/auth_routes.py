from flask import Blueprint, request, jsonify,current_app
from werkzeug.security import generate_password_hash, check_password_hash
from db import get_db_connection
import jwt
import datetime

auth_bp = Blueprint('auth_bp', __name__, url_prefix="/auth")




# # ---------------- LOGIN ----------------
# @auth_bp.route("/login", methods=["POST"])
# def login():
#     data = request.get_json()
#     email = data.get("email")
#     password = data.get("password")

#     conn = get_db_connection()
#     cur = conn.cursor(dictionary=True)
#     cur.execute("SELECT * FROM users WHERE email=%s", (email,))
#     user = cur.fetchone()
#     cur.close()
#     conn.close()

#     if not user or not check_password_hash(user["password"], password):
#         return jsonify({"error": "Invalid credentials"}), 401

#     return jsonify({
#         "message": "Login successful",
#         "user": {"id": user["id"], "username": user["username"]}
#     })


# ---------------- REGISTER ----------------
@auth_bp.route("/signup", methods=["POST"])
def signup():
    data = request.get_json()
    username = data.get("username")
    email = data.get("email")
    password = data.get("password")

    if not (username and email and password):
        return jsonify({"error": "Missing required fields"}), 400

    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute("SELECT id FROM users WHERE email=%s OR username=%s", (email, username))
    if cur.fetchone():
        cur.close()
        conn.close()
        return jsonify({"error": "User already exists"}), 400

    pw_hash = generate_password_hash(password)
    cur.execute(
        "INSERT INTO users (username,email,password) VALUES (%s,%s,%s)",
        (username, email, pw_hash)
    )
    conn.commit()
    cur.close()
    conn.close()

    return jsonify({"message": "User registered successfully"}), 201


@auth_bp.route("/signin", methods=["POST"])
def signin():
    data = request.get_json()
    email = data.get("email")
    password = data.get("password")

    conn = get_db_connection()
    cur = conn.cursor(dictionary=True)
    cur.execute("SELECT * FROM users WHERE email=%s", (email,))
    user = cur.fetchone()
    cur.close()
    conn.close()

    if not user or not check_password_hash(user["password"], password):
        return jsonify({"error": "Invalid credentials"}), 401

    # Create JWT token
    token = jwt.encode({
        'user_id': user['id'],
        'exp': datetime.datetime.utcnow() + datetime.timedelta(hours=24) # Token expires in 24 hours
    }, current_app.config['SECRET_KEY'], algorithm="HS256")

    return jsonify({
        "message": "Login successful",
        "access_token": token,
        "user": {"id": user["id"], "username": user["username"]}
    })


@auth_bp.route("/complete-onboarding", methods=["POST"])
def complete_onboarding():
    user_id = request.json.get("user_id")

    conn = get_db_connection()
    cur = conn.cursor(dictionary=True)
    cur.execute("UPDATE users SET onboarding_completed=TRUE WHERE id=%s", (user_id,))
    cur.commit()
    cur.close()

    return jsonify({"message":"Onboarding completed"})

