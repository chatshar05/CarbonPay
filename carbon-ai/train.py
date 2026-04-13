import pandas as pd
import pickle
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split

# Load dataset
data = pd.read_csv("dataset.csv")

# Convert category text → numbers using one-hot encoding
data_encoded = pd.get_dummies(data, columns=["category"])

# Split features and target
X = data_encoded.drop("carbon", axis=1)
y = data_encoded["carbon"]

# Train / test split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# Train model (Random Forest is better than Linear Regression)
model = RandomForestRegressor(
    n_estimators=200,
    random_state=42
)

model.fit(X_train, y_train)

# Save model
pickle.dump(model, open("carbon_model.pkl", "wb"))

# Save column structure (VERY IMPORTANT for prediction)
pickle.dump(X.columns, open("model_columns.pkl", "wb"))

print("Carbon prediction model trained successfully")
print("Model saved as carbon_model.pkl")