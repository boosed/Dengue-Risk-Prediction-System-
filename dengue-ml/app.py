from fastapi import FastAPI
from pydantic import BaseModel
import joblib
import pandas as pd

# Load the trained model once, when the server starts — not on every request
model   = joblib.load("dengue_risk_model.pkl")
app     = FastAPI()

# Defines the exact shape of data this endpoint expects to receive
class WeatherInput(BaseModel):
    rainfall_mm         : float
    humidity_pct        : float
    temp_min_c          : float
    temp_max_c          : float
    cases_1wk_ago       : int
    cases_2wk_ago       : int
    rolling_avg_cases   : float
    month               : int

@app.get("/")
def health_check():
    return {"status": "ML service is running"}

@app.post("/predict")
def predict_risk(data: WeatherInput):
    # Convert the incoming request into the same shape the model was trained on
    input_df = pd.DataFrame([{
        "rainfall_mm"       : data.rainfall_mm,
        "humidity_pct"      : data.humidity_pct,
        "temp_min_c"        : data.temp_min_c,
        "temp_max_c"        : data.temp_max_c,
        "cases_1wk_ago"     : data.cases_1wk_ago,
        "cases_2wk_ago"     : data.cases_2wk_ago,
        "rolling_avg_cases" : data.rolling_avg_cases,
        "month"             : data.month,
    }])
    prediction      = model.predict(input_df)[0]
    probabilities   = model.predict_proba(input_df)[0]
    confidence      = max(probabilities)
    return {
        "risk_level"    : prediction,
        "confidence"    : round(float(confidence), 2)
    }