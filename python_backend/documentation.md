# DharmaConnect — Python Intelligence Service Documentation

> **Current Stage:** Phase 5 Complete (AI Sales Assistant with Gradual RAG & Local-Language Pitch Generation)  
> **Owner:** Member 1 (Python, Data Processing, Analytics & AI)

---

## 1. Purpose of This Service

This standalone Python FastAPI service provides intelligence and analytics for **DharmaConnect**, while **Member 2 (Java Spring Boot + PostgreSQL)** remains the main backend and database owner.

```text
React / React Native (Member 3)
        │
        │ HTTP Request
        ▼
Java Spring Boot (Member 2)  ── Auth, CRUD, PostgreSQL
        │
        │ HTTP + JSON
        ▼
Python FastAPI (Member 1)    ── Analytics, Recommendations, AI Assistant
```

---

## 2. Current Project Structure (Phase 5)

```text
python_backend/
├── .venv/
├── .env.example                            # Template for GEMINI_API_KEY & GEMINI_MODEL
├── app/
│   ├── __init__.py
│   ├── main.py                             # FastAPI app instance & router registration
│   ├── routers/
│   │   ├── __init__.py
│   │   ├── validators.py                   # Shared enum validation helper
│   │   ├── analytics.py                    # /analytics/* endpoints
│   │   ├── recommendations.py              # /recommendations endpoint
│   │   └── ai_assistant.py                 # /ai/generate-pitch endpoint
│   ├── schemas/
│   │   ├── __init__.py
│   │   ├── analytics.py                    # Analytics Pydantic models
│   │   ├── recommendation.py               # Recommendation Pydantic models
│   │   └── ai_assistant.py                 # AI Assistant Pydantic models
│   ├── data/
│   │   ├── synthetic_categories.csv
│   │   ├── synthetic_products.csv
│   │   ├── synthetic_users.csv
│   │   ├── synthetic_sales.csv
│   │   ├── synthetic_surveys.json
│   │   └── approved_product_knowledge.json # Grounded product facts for RAG
│   ├── analytics/
│   │   ├── __init__.py
│   │   ├── data_processor.py               # Pandas validation & cleaning
│   │   ├── prototype_db.py                 # In-memory SQLite prototype
│   │   ├── sales_analytics.py
│   │   └── survey_analytics.py
│   ├── recommendations/
│   │   ├── __init__.py
│   │   └── recommender.py                  # Rule-based weighted scoring engine
│   └── ai_assistant/
│       ├── __init__.py
│       ├── knowledge_retriever.py          # RAG retrieval from approved JSON + ProductDB
│       └── sales_assistant.py              # Grounded prompt builder + Gemini API call
├── requirements.txt                        # fastapi, uvicorn, pandas, python-dotenv, google-genai, pytest, httpx
├── tests/
│   ├── __init__.py
│   └── test_app.py                         # Automated pytest suite for Phases 1–5
└── documentation.md                        # Project documentation (updated each phase)
```

---

## 3. Environment Setup & Secrets

```bash
cd python_backend
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env    # Then edit .env and add your real GEMINI_API_KEY
uvicorn app.main:app --reload
```

- **Base URL:** `http://127.0.0.1:8000`
- **Swagger UI:** `http://127.0.0.1:8000/docs`
- **Security Note:** Never commit `.env` to Git; only `.env.example` belongs in version control.

---

## 4. API Endpoints

### 4.1 `GET /health`
Verifies that the Python FastAPI service is running.

### 4.2 `POST /recommendations`
Rule-based weighted scoring (`regional_demand: 0.50`, `dle_product_history: 0.20`, `dle_category_affinity: 0.10`, `stock_availability: 0.20`). Excludes out-of-stock products.

### 4.3 `GET /analytics/regional`
Top-demand products grouped by location (`?location=Nalgonda` optional).

### 4.4 `GET /analytics/products`
All-time sales transaction counts and gross revenue for every product (`LEFT JOIN`).

### 4.5 `GET /analytics/dle-performance`
All-time sales performance per DLE (`?location=Warangal` optional).

### 4.6 `GET /analytics/surveys`
Survey counts overall, by location, and by language (`?location=Nalgonda` optional).

### 4.7 `POST /ai/generate-pitch` *(Phase 5 RAG + LLM)*
Generates a grounded sales pitch or answers a customer question in `Telugu`, `Hindi`, or `English`.

- **4-Step RAG Flow:**
  1. Load approved product knowledge (`app/data/approved_product_knowledge.json`).
  2. Retrieve facts for `product_id` + live `Price` and `Stock` from `ProductDB`.
  3. Pass retrieved facts into a strict anti-hallucination prompt.
  4. Call Gemini API (`google-genai`)—or return a zero-hallucination grounded fallback if `GEMINI_API_KEY` is not yet configured.
- **Example Request (`PitchRequest`):**
```json
{
  "product_id": 1,
  "language": "Telugu",
  "location": "Nalgonda",
  "customer_question": "How do I charge this lamp?",
  "tone": "simple and respectful"
}
```
- **Errors:** `422` (Pydantic validation error), `400` (unapproved `language`/`location`), `404` (`product_id` not found), `502` (LLM API failure).
- **Spring Boot Call:** `POST http://localhost:8000/ai/generate-pitch`

---

## 5. Development Roadmap

- [x] **Phase 1:** Virtual environment, FastAPI setup, `GET /health`, `POST /recommendations` contract
- [x] **Phase 2:** Synthetic datasets (CSV/JSON), Pandas loading, validation, cleaning & grouping
- [x] **Phase 3:** SQL & Pandas sales and survey analytics + FastAPI `/analytics/*` endpoints
- [x] **Phase 4:** Rule-based weighted product recommendation engine
- [x] **Phase 5:** AI sales assistant (RAG + LLM local-language pitches)
- [ ] **Phase 6:** Full Java Spring Boot HTTP integration & error handling
- [ ] **Phase 7:** End-to-end testing & deployment prep
