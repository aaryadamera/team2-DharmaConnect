from fastapi import APIRouter, HTTPException

from app.ai_assistant.sales_assistant import generate_grounded_sales_pitch
from app.analytics.data_processor import VALID_LANGUAGES, VALID_LOCATIONS
from app.routers.validators import normalize_and_validate_enum
from app.schemas.ai_assistant import PitchRequest, PitchResponse

router = APIRouter(prefix="/ai", tags=["AI Sales Assistant"])


@router.post("/generate-pitch", response_model=PitchResponse)
def generate_pitch(request: PitchRequest):
    """
    Generate a grounded local-language sales pitch or customer Q&A answer
    using RAG over approved product knowledge.
    """
    clean_language = normalize_and_validate_enum(
        request.language, VALID_LANGUAGES, "language"
    )
    clean_location = normalize_and_validate_enum(
        request.location, VALID_LOCATIONS, "location"
    )

    try:
        result = generate_grounded_sales_pitch(
            product_id=request.product_id,
            language=clean_language,
            location=clean_location,
            customer_question=request.customer_question,
            tone=request.tone,
        )
    except Exception as exc:
        raise HTTPException(
            status_code=502,
            detail=f"LLM API call failed: {exc}",
        ) from exc

    if result is None:
        raise HTTPException(
            status_code=404,
            detail=f"Product ID {request.product_id} was not found in approved product knowledge.",
        )

    return PitchResponse(**result)
