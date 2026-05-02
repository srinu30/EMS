from pymongo import MongoClient

# Replace with your MongoDB URL (local or Atlas)
MONGO_URL = "mongodb://localhost:27017"

client = MongoClient(MONGO_URL)

db = client["employee_db"]
employee_collection = db["employees"]
