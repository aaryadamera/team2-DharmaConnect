from fastapi.testclient import TestClient

from app.analytics.data_processor import (
    DATA_DIR,
    clean_sales_data,
    clean_surveys_data,
    load_sales_csv,
    load_surveys_json,
)
from app.main import app

# TestClient lets us call FastAPI endpoints directly in Python without starting Uvicorn.
client = TestClient(app)


# --- PHASE 1 TESTS ---
def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {
        "status": "ok",
        "service": "dharmaconnect-python-ai",
    }


# --- PHASE 2 TESTS ---
def test_clean_sales_data():
    raw_df = load_sales_csv(DATA_DIR / "synthetic_sales.csv")
    clean_df, report = clean_sales_data(raw_df)

    assert report["total_rows"] == 12
    assert report["invalid_rows_removed"] == 3
    assert report["duplicate_rows_removed"] == 1
    assert report["clean_rows_remaining"] == 8
    assert len(clean_df) == 8


def test_clean_surveys_data():
    raw_df = load_surveys_json(DATA_DIR / "synthetic_surveys.json")
    clean_df, report = clean_surveys_data(raw_df)

    assert report["total_rows"] == 8
    assert report["invalid_rows_removed"] == 2
    assert report["duplicate_rows_removed"] == 2
    assert report["clean_rows_remaining"] == 4
    assert len(clean_df) == 4


# --- PHASE 3 TESTS ---
def test_regional_analytics_valid_and_invalid_location():
    ok_res = client.get("/analytics/regional?location=Nalgonda")
    assert ok_res.status_code == 200
    data = ok_res.json()
    assert data["location_filter"] == "Nalgonda"
    assert len(data["items"]) >= 1

    bad_res = client.get("/analytics/regional?location=UnknownCity")
    assert bad_res.status_code == 400


def test_product_analytics_includes_zero_sales_product():
    res = client.get("/analytics/products")
    assert res.status_code == 200
    items = res.json()["items"]
    product_4 = next(item for item in items if item["product_id"] == 4)
    assert product_4["product_name"] == "Solar Home Lantern"
    assert product_4["transaction_count"] == 0
    assert product_4["sales_revenue"] == 0.0


def test_dle_performance_and_survey_analytics():
    dle_res = client.get("/analytics/dle-performance?location=Nalgonda")
    assert dle_res.status_code == 200
    dle_items = dle_res.json()["items"]
    # User 5 (Asha Rani) is in Nalgonda with 0 sales; LEFT JOIN keeps her visible.
    user_5 = next(item for item in dle_items if item["user_id"] == 5)
    assert user_5["transaction_count"] == 0

    survey_res = client.get("/analytics/surveys")
    assert survey_res.status_code == 200
    survey_data = survey_res.json()
    assert survey_data["total_surveys"] == 4
    assert survey_data["previous_month_surveys"] is None
    assert survey_data["surveys_by_dle"] is None


# --- PHASE 4 TESTS ---
def test_recommendations_scoring_and_stock_filter():
    res = client.post(
        "/recommendations",
        json={
            "user_id": 1,
            "location": "Nalgonda",
            "language": "Telugu",
            "limit": 5,
        },
    )
    assert res.status_code == 200
    recs = res.json()["recommendations"]
    # Product 4 has Stock=0, so only 3 in-stock products should appear.
    assert len(recs) == 3
    assert recs[0]["product_id"] == 1
    assert all(item["product_id"] != 4 for item in recs)


def test_recommendations_cold_start_and_pydantic_validation():
    # Cold-start DLE (User 5 has 0 personal sales) should still get recommendations.
    cold_res = client.post(
        "/recommendations",
        json={"user_id": 5, "location": "Nalgonda", "language": "Hindi", "limit": 2},
    )
    assert cold_res.status_code == 200
    assert len(cold_res.json()["recommendations"]) == 2

    # Invalid Pydantic input should return 422 Unprocessable Entity.
    bad_res = client.post(
        "/recommendations",
        json={"user_id": -1, "location": "A", "limit": 20},
    )
    assert bad_res.status_code == 422


# --- PHASE 5 TESTS ---
def test_ai_pitch_grounded_fallback(monkeypatch, tmp_path):
    # Ensure test does not depend on external network or a live .env API key.
    monkeypatch.setattr("app.ai_assistant.sales_assistant.ENV_PATH", tmp_path / ".env")
    monkeypatch.delenv("GEMINI_API_KEY", raising=False)

    res = client.post(
        "/ai/generate-pitch",
        json={
            "product_id": 1,
            "language": "Telugu",
            "location": "Nalgonda",
            "customer_question": "How do I charge this lamp?",
        },
    )
    assert res.status_code == 200
    data = res.json()
    assert data["used_llm"] is False
    assert "Approved Catalog Price: Rs. 450.00" in data["retrieved_facts"]


def test_ai_pitch_unknown_product_returns_404():
    res = client.post(
        "/ai/generate-pitch",
        json={"product_id": 999, "language": "Telugu", "location": "Nalgonda"},
    )
    assert res.status_code == 404
