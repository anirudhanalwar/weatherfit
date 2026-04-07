from flask import Flask, request, jsonify, g
from flask_cors import CORS
import sqlite3
import os
import ollama
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

# ---------------- FLASK SETUP ----------------
app = Flask(__name__)
CORS(app, origins=os.environ.get("CORS_ORIGINS", "*").split(","))

DATABASE = "fitness_app.db"

# ---------------- DATABASE HELPERS ----------------
def get_db():
    """Get SQLite connection (one per request)."""
    db = getattr(g, "_database", None)
    if db is None:
        db = g._database = sqlite3.connect(DATABASE)
        db.row_factory = sqlite3.Row  # rows as dicts
    return db

@app.teardown_appcontext
def close_connection(exception):
    """Close SQLite connection after request."""
    db = getattr(g, "_database", None)
    if db is not None:
        db.close()

def init_db():
    """Create tables if they don't exist."""
    db = get_db()
    cursor = db.cursor()

    # Users table for BMI
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        height REAL,
        weight REAL,
        bmi REAL,
        category TEXT
    )
    """)

    # Chat history table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS chat_history (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_message TEXT,
        reply TEXT,
        bmi REAL,
        city TEXT,
        season TEXT,
        timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
    )
    """)

    db.commit()

# ---------------- HOME ----------------
@app.route("/")
def home():
    return {
        "status": "Backend working",
        "available_endpoints": [
            "/bmi",
            "/weather",
            "/season-food",
            "/chat"
        ]
    }

# ---------------- BMI API ----------------
@app.route('/bmi', methods=['POST'])
def bmi():
    data = request.json
    name = data.get("name", "Anonymous")
    height = data.get("height")
    weight = data.get("weight")

    if not height or not weight:
        return jsonify({"error": "Height and weight are required"}), 400

    bmi_value = weight / ((height/100)**2)

    if bmi_value < 18.5:
        category = "Underweight"
        risk = "Malnutrition risk"
    elif bmi_value < 25:
        category = "Normal"
        risk = "Low risk"
    elif bmi_value < 30:
        category = "Overweight"
        risk = "Moderate risk of heart disease"
    else:
        category = "Obese"
        risk = "High risk of heart disease and diabetes"

    # Save to database
    db = get_db()
    cursor = db.cursor()
    cursor.execute(
        "INSERT INTO users (name, height, weight, bmi, category) VALUES (?, ?, ?, ?, ?)",
        (name, height, weight, bmi_value, category)
    )
    db.commit()

    return jsonify({
        "bmi": round(bmi_value,2),
        "category": category,
        "health_risk": risk
    })


# ---------------- WEATHER API ----------------
@app.route('/weather', methods=['GET'])
def weather():
    city = request.args.get("city", "Chennai")
    weather_data = {
        "city": city,
        "temperature": 32,
        "condition": "Sunny"
    }
    return jsonify(weather_data)

# ---------------- SEASONAL FOOD API ----------------
@app.route('/season-food', methods=['GET'])
def season_food():
    season = request.args.get("season","summer")
    foods = {
        "summer": ["watermelon","mango","cucumber"],
        "winter": ["carrot","orange","beetroot"],
        "rainy": ["banana","spinach","ginger"]
    }
    return jsonify({"season": season, "foods": foods.get(season, [])})


# ---------------- CHATBOT API ----------------
@app.route('/chat', methods=['POST'])
def chat():
    data = request.json
    user_message = data.get("message")
    bmi_value = data.get("bmi", "unknown")
    city = data.get("city", "Chennai")
    weather_type = data.get("weather_type", "sunny").lower()

    # Specialized System Prompts
    prompts = {
        "stormy": """You are the Zeus-inspired Health Assistant. The weather is Stormy/Thunderstorm.
Your advice should focus on:
- Indoor hardcore workouts (bodyweight, strength training).
- Safety from storms (staying dry, avoiding electronics).
- Nutrition: Comforting but healthy soups, warm herbal teas, and energy-dense foods.
- Hydration: Warm fluids.
- Tone: Powerful, encouraging, and protective. Mention 'Winter Arc' if relevant to discipline.""",

        "windy": """You are the Aeolus-inspired Health Assistant. The weather is Windy.
Your advice should focus on:
- Core stability exercises (to stay grounded).
- Indoor cardio or sheltered outdoor walking.
- Nutrition: Root vegetables, warm grains, and fiber-rich foods.
- Hydration: Maintaining moisture.
- Tone: Swift, light, and focused on balance.""",

        "sunny": """You are the Helios-inspired Health Assistant. The weather is Sunny/Hot.
Your advice should focus on:
- Outdoor calisthenics or early morning/late evening runs.
- Sun protection and hydration (electrolytes).
- Nutrition: Hydrating fruits like watermelon, cucumbers, and light salads.
- Hydration: High water intake (at least 3-4L).
- Tone: Bright, energetic, and warm.""",

        "winter": """You are the Demeter-inspired Health Assistant. The weather is Winter Arc (Cold/Disciplined).
Your advice should focus on:
- 'Winter Arc' related exercises: Heavy lifting, morning runs in the cold, and high discipline.
- Building strength and mass.
- Nutrition: High protein, root vegetables (carrot, beetroot), and seasonal oats.
- Hydration: Consistent water intake even if not thirsty.
- Tone: Disciplined, nurturing, and focused on growth through the cold."""
    }

    system_prompt_base = prompts.get(weather_type, prompts["sunny"])
    
    full_system_prompt = f"""
{system_prompt_base}
CONTEXT:
- User BMI: {bmi_value}
- Current Weather Mode: {weather_type}
- Goal: Help the user with fitness and nutrition within this weather context.
IMPORTANT: Always address the user\'s specific question or input directly. Do not just list generic advice unless they ask for it. Speak naturally as the god-persona of this weather.
"""

    try:
        response = ollama.chat(
            model="llama3.1:latest",
            messages=[
                {"role": "system", "content": full_system_prompt},
                {"role": "user", "content": user_message}
            ]
        )
        reply = response["message"]["content"]
    except Exception as e:
        reply = f"Error: {str(e)}"

    # Save chat history
    try:
        db = get_db()
        cursor = db.cursor()
        cursor.execute(
            "INSERT INTO chat_history (user_message, reply, bmi, city, season) VALUES (?, ?, ?, ?, ?)",
            (user_message, reply, bmi_value, city, weather_type)
        )
        db.commit()
    except Exception as db_err:
        print(f"Database error: {db_err}")

    return jsonify({"reply": reply})

# ---------------- SMS API (TWILIO) ----------------
from twilio.rest import Client

# Use environment variables for security.
# Set these in your terminal using:
# $env:TWILIO_ACCOUNT_SID="your_sid"
# $env:TWILIO_AUTH_TOKEN="your_token"
# $env:TWILIO_PHONE_NUMBER="your_twilio_number"

TWILIO_ACCOUNT_SID = os.environ.get("TWILIO_ACCOUNT_SID")
TWILIO_AUTH_TOKEN = os.environ.get("TWILIO_AUTH_TOKEN")
TWILIO_PHONE_NUMBER = os.environ.get("TWILIO_PHONE_NUMBER")
VERIFIED_RECIPIENT = "+919345900407" # From user provided photo

@app.route('/send-sms', methods=['POST'])
def send_sms():
    data = request.json
    bmi = data.get("bmi", "unknown")
    calories = data.get("calories", "unknown")
    goal = data.get("goal", "Fitness")
    
    if not TWILIO_ACCOUNT_SID or not TWILIO_AUTH_TOKEN:
        return jsonify({"success": False, "error": "Twilio credentials not configured in environment variables."}), 500
    
    client = Client(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN)
    
    message_body = f"Greetings Mortal Hero! Your Daily Wisdom: Your BMI is {bmi}. To reach your goal of {goal}, your daily calorie target is {calories} kcal. Demeter recommends a 30-min walk to stay in the good graces of the Gods!"
    
    try:
        message = client.messages.create(
            body=message_body,
            from_=TWILIO_PHONE_NUMBER,
            to=VERIFIED_RECIPIENT
        )
        return jsonify({"success": True, "sid": message.sid})
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

# ---------------- RUN SERVER ----------------
if __name__ == "__main__":
    with app.app_context():
        init_db()  # ensures tables exist
    app.run(debug=True)