import pandas as pd
from sklearn.ensemble import HistGradientBoostingClassifier
from sklearn.metrics import classification_report, accuracy_score
import joblib

df = pd.read_csv("srilanka_dengue_2026_v2.csv")
df = df.dropna(subset=["rolling_avg_cases"])
df["month"] = pd.to_datetime(df["week_start"]).dt.month
df = df.sort_values("week_start").reset_index(drop=True)

feature_cols = [
    "rainfall_mm", "humidity_pct", "temp_min_c", "temp_max_c",
    "cases_1wk_ago", "cases_2wk_ago", "rolling_avg_cases", "month"
]
X = df[feature_cols]
y = df["risk_level"]

split_index = int(len(df) * 0.8)
X_train, X_test = X.iloc[:split_index], X.iloc[split_index:]
y_train, y_test = y.iloc[:split_index], y.iloc[split_index:]

model = HistGradientBoostingClassifier(
    max_depth=6,
    learning_rate=0.1,
    random_state=42
)
model.fit(X_train, y_train)
predictions = model.predict(X_test)

print("Accuracy:", accuracy_score(y_test, predictions))
print(classification_report(y_test, predictions))

# Save the trained model to a file so FastAPI can load it later without retraining
joblib.dump(model, "dengue_risk_model.pkl")
print("Model saved to dengue_risk_model.pkl")