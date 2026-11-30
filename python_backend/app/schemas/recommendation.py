from pydantic import BaseModel, Field


# Request model: defines and validates the JSON body sent TO Python (e.g., from Spring Boot).
class RecommendationRequest(BaseModel):
    user_id: int = Field(
        ...,
        gt=0,
        description="DLE UserId from UserDB (must be greater than 0)",
    )
    location: str = Field(
        ...,
        min_length=2,
        description="Village or region name matching UserDB.Location",
    )
    language: str = Field(
        default="English",
        min_length=2,
        description="Preferred language from Language enum (e.g., Telugu, Hindi, English)",
    )
    limit: int = Field(
        default=3,
        ge=1,
        le=10,
        description="Maximum number of product recommendations to return (1 to 10)",
    )


# Single ranked product inside the response list.
class RecommendedProduct(BaseModel):
    product_id: int
    product_name: str
    category_name: str
    score: float
    reason: str


# Response model: defines the exact JSON structure Python sends BACK.
class RecommendationResponse(BaseModel):
    user_id: int
    location: str
    language: str
    is_synthetic_data: bool
    scoring_weights: dict[str, float]
    recommendations: list[RecommendedProduct]
    notes: list[str]
