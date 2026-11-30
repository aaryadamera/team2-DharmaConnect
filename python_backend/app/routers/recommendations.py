from fastapi import APIRouter

from app.analytics.data_processor import VALID_LANGUAGES, VALID_LOCATIONS
from app.recommendations.recommender import SCORING_WEIGHTS, recommend_products
from app.routers.validators import normalize_and_validate_enum
from app.schemas.recommendation import (
    RecommendationRequest,
    RecommendationResponse,
)

router = APIRouter(tags=["Recommendations"])

RECOMMENDATION_NOTES = [
    "Rule-based weighted scoring over synthetic prototype data.",
    "Out-of-stock products (Stock <= 0) are automatically excluded.",
    "Cross-product bundle relationships are not in the current schema; category affinity is used instead.",
]


@router.post("/recommendations", response_model=RecommendationResponse)
def get_recommendations(request: RecommendationRequest):
    """
    Generate rule-based product recommendations for a DLE using:
    regional demand, personal sales history, category affinity, and stock availability.
    """
    clean_location = normalize_and_validate_enum(
        request.location, VALID_LOCATIONS, "location"
    )
    clean_language = normalize_and_validate_enum(
        request.language, VALID_LANGUAGES, "language"
    )

    items = recommend_products(
        user_id=request.user_id,
        location=clean_location,
        limit=request.limit,
    )

    return RecommendationResponse(
        user_id=request.user_id,
        location=clean_location,
        language=clean_language,
        is_synthetic_data=True,
        scoring_weights=SCORING_WEIGHTS,
        recommendations=items,
        notes=RECOMMENDATION_NOTES,
    )
