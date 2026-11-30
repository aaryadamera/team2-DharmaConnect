from pydantic import BaseModel, ConfigDict, Field


class PitchRequest(BaseModel):
    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "product_id": 2,
                "language": "Telugu",
                "location": "Nalgonda",
                "customer_question": None,
                "tone": "simple and respectful",
            }
        }
    )

    product_id: int = Field(
        ...,
        gt=0,
        description="ProductId from ProductDB",
    )
    language: str = Field(
        default="Telugu",
        min_length=2,
        description="Target language for the pitch or answer (Telugu, Hindi, English)",
    )
    location: str = Field(
        default="Nalgonda",
        min_length=2,
        description="Village or region context for the DLE",
    )
    customer_question: str | None = Field(
        default=None,
        max_length=300,
        description="Optional customer question; leave null to generate a spoken sales pitch",
    )
    tone: str = Field(
        default="simple and respectful",
        min_length=3,
        max_length=60,
        description="Speaking style for the pitch",
    )


class PitchResponse(BaseModel):
    product_id: int
    product_name: str
    language: str
    location: str
    used_llm: bool
    model_used: str
    generated_pitch: str
    retrieved_facts: list[str]
    guardrail_note: str
