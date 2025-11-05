from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3

app = Flask(__name__)
CORS(app)  # Allow React frontend to connect

DB_NAME = "blood_donor.db"

# ---------------- Database Setup ---------------- #
def init_db():
    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()

    # Donors table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS donors (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            blood_group TEXT NOT NULL,
            city TEXT NOT NULL,
            phone TEXT NOT NULL
        )
    """)

    # Users table (for Sign Up / Sign In)
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL
        )
    """)

    conn.commit()
    conn.close()

# Call DB initializer
init_db()

# ---------------- Donor APIs ---------------- #
@app.route("/register_donor", methods=["POST"])
def register_donor():
    data = request.json
    name = data.get("name")
    email = data.get("email")
    blood_group = data.get("blood_group")
    city = data.get("city")
    phone = data.get("phone")

    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()
    cursor.execute(
        "INSERT INTO donors (name, email, blood_group, city, phone) VALUES (?, ?, ?, ?, ?)",
        (name, email, blood_group, city, phone)
    )
    conn.commit()
    conn.close()

    return jsonify({"status": "success", "message": "Donor registered successfully"})

@app.route("/search_donors", methods=["GET"])
def search_donors():
    blood_group = request.args.get("blood_group")
    city = request.args.get("city")

    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()
    cursor.execute(
        "SELECT * FROM donors WHERE blood_group=? AND city=?",
        (blood_group, city)
    )
    donors = cursor.fetchall()
    conn.close()

    return jsonify(donors)

# ---------------- User Auth APIs ---------------- #
@app.route("/signup", methods=["POST"])
def signup():
    data = request.json
    username = data.get("username")
    password = data.get("password")  # ⚠️ Plain text for now (hash in real apps!)

    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()
    try:
        cursor.execute("INSERT INTO users (username, password) VALUES (?, ?)", (username, password))
        conn.commit()
        return jsonify({"status": "success", "message": "User registered successfully"})
    except sqlite3.IntegrityError:
        return jsonify({"status": "error", "message": "Username already exists"})
    finally:
        conn.close()

@app.route("/signin", methods=["POST"])
def signin():
    data = request.json
    username = data.get("username")
    password = data.get("password")

    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM users WHERE username=? AND password=?", (username, password))
    user = cursor.fetchone()
    conn.close()

    if user:
        return jsonify({"status": "success", "message": "Login successful"})
    else:
        return jsonify({"status": "error", "message": "Invalid credentials"})

# ---------------- Run Flask ---------------- #
if __name__ == "__main__":
    app.run(debug=True)
