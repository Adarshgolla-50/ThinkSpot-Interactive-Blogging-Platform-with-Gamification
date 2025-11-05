from flask import Blueprint, request, jsonify, current_app
import os
from db import get_db_connection
from werkzeug.utils import secure_filename


post_bp = Blueprint('post_bp', __name__, url_prefix="/posts")

# --- GET ALL POSTS (Public - No token needed) ---
@post_bp.route("/", methods=["GET"])
def get_all_posts():
    conn = get_db_connection()
    cur = conn.cursor(dictionary=True)
    query = """
        SELECT p.id, p.title, p.content, p.tags, p.likes, p.views, p.created_at, u.username
        FROM posts p JOIN users u ON p.user_id = u.id
        ORDER BY p.created_at DESC
    """
    cur.execute(query)
    posts = cur.fetchall()
    cur.close()
    conn.close()
    return jsonify(posts), 200

# --- CREATE A POST (Protected - Token required) ---
# @post_bp.route("/create", methods=["POST"])
# @token_required
# def create_post(current_user): # The decorator passes the current_user
#     data = request.get_json()
#     title = data.get("title")
#     content = data.get("content")
#     tags = data.get("tags")

#     if not title or not content:
#         return jsonify({"error": "Title and content are required"}), 400
    
#     user_id = current_user["id"] # Get ID from the token, not the request body

#     conn = get_db_connection()
#     cur = conn.cursor()
#     # 1. Insert post
#     cur.execute(
#         "INSERT INTO posts (user_id, title, content, tags) VALUES (%s, %s, %s, %s)",
#         (user_id, title, content, tags)
#     )
#     # 2. Update user points
#     cur.execute("UPDATE users SET points = points + 10 WHERE id = %s", (user_id,))
#     conn.commit()
#     cur.close()
#     conn.close()
    
#     return jsonify({"message": "Post created successfully"}), 201



# CREATE POST WITH IMAGE UPLOAD
@post_bp.route("/create", methods=["POST"])
def create_post():
    user_id = request.form.get("user_id")
    title = request.form.get("title")
    content = request.form.get("content")
    tags = request.form.get("tags")

    file = request.files.get("cover_image")

    filename = None
    if file:
        filename = secure_filename(file.filename)
        path = os.path.join(current_app.config["UPLOAD_FOLDER"], filename)
        file.save(path)

    conn = get_db_connection()
    cur = conn.cursor()

    sql = """
    INSERT INTO posts(user_id,title,content,tags,cover_image)
    VALUES(%s,%s,%s,%s,%s)
    """

    cur.execute(sql, (user_id, title, content, tags, filename))
    conn.commit()

    cur.close()
    conn.close()

    return jsonify({"message": "Post created successfully"})