import pickle
import pandas as pd
from fastapi import FastAPI
from pydantic import BaseModel

# -------------------------------
# FastAPI App
# -------------------------------
app = FastAPI()

# -------------------------------
# Load AI Model
# -------------------------------
model = pickle.load(open("carbon_model.pkl", "rb"))
model_columns = pickle.load(open("model_columns.pkl", "rb"))

# Supported categories
VALID_CATEGORIES = ["electricity", "broadband", "gas"]


# -------------------------------
# Request Structure
# -------------------------------
class Transaction(BaseModel):
    category: str
    amount: float


# -------------------------------
# Home Route
# -------------------------------
@app.get("/")
def home():
    return {
        "message": "Carbon AI prediction API running",
        "supported_categories": VALID_CATEGORIES
    }


# -------------------------------
# Prediction Route
# -------------------------------
@app.post("/predict")
def predict_carbon(transaction: Transaction):

    category = transaction.category.lower()
    amount = transaction.amount

    # Validate category
    if category not in VALID_CATEGORIES:
        return {
            "error": "Invalid category",
            "valid_categories": VALID_CATEGORIES
        }

    # -------------------------------
    # Prepare Input
    # -------------------------------
    input_data = {"amount": amount}

    # Initialize category columns
    for col in model_columns:
        if col.startswith("category_"):
            input_data[col] = 0

    # Activate selected category
    category_col = f"category_{category}"

    if category_col in input_data:
        input_data[category_col] = 1

    # Convert to dataframe
    df = pd.DataFrame([input_data])

    # Match training columns
    df = df.reindex(columns=model_columns, fill_value=0)

    # -------------------------------
    # Predict Carbon
    # -------------------------------
    prediction = model.predict(df)[0]

    return {
        "category": category,
        "amount": amount,
        "predicted_carbon": round(float(prediction), 4)
    }