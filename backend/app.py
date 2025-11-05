from flask import Flask
from flask_cors import CORS
from routes import auth_bp, post_bp
import os

app = Flask(__name__)
CORS(app)

# IMPORTANT: Set a secret key for JWT signing
app.config['SECRET_KEY'] = 'your-super-secret-and-long-key'   # change this later

# Upload folder for cover images
UPLOAD_FOLDER = "uploads/posts"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER

# Register blueprints
app.register_blueprint(auth_bp)
app.register_blueprint(post_bp)

if __name__ == "__main__":
    app.run(debug=True, port=5000)
