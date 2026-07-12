# Dengue Risk Prediction & Automated SMS Alert System

Automated dengue risk prediction and SMS alert system for Sri Lanka — combines real government surveillance data and weather forecasts with a machine learning model to predict district-level outbreak risk, and automatically warns at-risk communities via SMS.

Built as a feasibility demo covering 8 Sri Lankan districts (Colombo, Gampaha, Kandy, Matara, Kalutara, Ratnapura, Galle, Kegalle).

---

## How it works

1. **Weekly bulletin upload** — an admin uploads the latest NDCU (National Dengue Control Unit) surveillance bulletin PDF.
2. **Parsing** — the system extracts district-level case counts and calculates real week-over-week case deltas.
3. **Weather forecast** — live 7-day weather forecast (rainfall, humidity, temperature) is pulled per district via Open-Meteo.
4. **Prediction** — a trained ML model classifies each district's risk for the coming week as Low, Medium, or High.
5. **Automated alerting** — districts predicted High risk automatically trigger SMS alerts to all registered residents in that district.
6. **Dashboard** — a live dashboard shows current risk levels per district, updating automatically.

```
Bulletin PDF → Parser → Case history (DB)
                                        ↘
Weather API  ──────────────────────────→  ML Service (FastAPI)  →  Risk level
                                                                        ↓
                                                        Backend (Node.js) → High risk?
                                                                        ↓                ↘
                                                              Dashboard (React)      SMS Alert (Text.lk)
```

---

## Tech stack

| Layer | Technology |
|---|---|
| ML model | Python, scikit-learn (Gradient Boosting) |
| ML API | Python, FastAPI |
| Backend | Node.js, Express |
| Database | PostgreSQL |
| Scheduler | node-cron |
| SMS delivery | Text.lk API |
| Frontend | React, Vite, Tailwind CSS |
| PDF parsing | pdfplumber |

---

## Project structure

```
dengue-ml/         Python ML training + FastAPI prediction service
dengue-backend/     Node.js/Express API, database, scheduler, SMS, bulletin parser
dengue-dashboard/   React frontend
```

---

## Setup

### 1. ML service (`dengue-ml`)

```bash
cd dengue-ml
python -m venv venv
venv\Scripts\activate          # Windows
pip install pandas scikit-learn fastapi uvicorn joblib pdfplumber psycopg2-binary python-dotenv

python train.py                # trains the model, saves dengue_risk_model.pkl
uvicorn app:app --reload --port 8001
```

### 2. Backend (`dengue-backend`)

```bash
cd dengue-backend
npm install

# create .env with:
# PORT=5000
# DB_USER=postgres
# DB_PASSWORD=your_password
# DB_HOST=localhost
# DB_PORT=5432
# DB_NAME=dengue_alert_db
# ML_SERVICE_URL=http://localhost:8001
# TEXTLK_API_KEY=your_textlk_key

npm run dev
```

Run the SQL in `sql/schema.sql` against your PostgreSQL database before first use (creates `districts`, `leaders`, `contacts`, `risk_predictions`, `bulletin_reports`, `case_reports`).

### 3. Frontend (`dengue-dashboard`)

```bash
cd dengue-dashboard
npm install
npm run dev
```

Visit `http://localhost:5173`.

---

## Core API endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/login` | Leader login |
| GET | `/api/contacts/:districtId` | List contacts for a district |
| POST | `/api/contacts` | Add a contact |
| GET | `/api/districts` | Current risk level per district |
| POST | `/api/bulletin/upload` | Upload weekly bulletin PDF → parses, updates case data, runs prediction |
| POST | `/api/run-weekly-check` | Manually trigger a prediction + alert cycle |

---

## Data sources

- **Case data**: [National Dengue Control Unit (NDCU)](https://www.dengue.health.gov.lk/) weekly surveillance bulletins
- **Weather data**: [Open-Meteo](https://open-meteo.com/) forecast API

---

## Known limitations (by design, for this demo phase)

- Covers 8 districts, not all 25 — scoped intentionally for a feasibility demo
- Bulletin ingestion is semi-automated (manual upload of the weekly PDF), not fully auto-scraped from the government site
- Case history accuracy improves over time as more real weekly bulletins are processed — early predictions rely on limited historical depth
- SMS delivery uses Text.lk's free tier; production rollout would need a paid plan and a registered sender ID

---

## Security notes

- Passwords are hashed with bcrypt, never stored in plaintext
- All credentials and API keys are stored in `.env`, excluded from version control
- The ML prediction service is only intended to be called internally by the backend, not exposed publicly
- SQL queries use parameterized statements throughout to prevent injection

---

## License

This project was built as a client feasibility demo. License terms to be defined by the project owner.