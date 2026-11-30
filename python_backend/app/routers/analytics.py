from fastapi import APIRouter, Query

from app.analytics.data_processor import VALID_LOCATIONS
from app.analytics.sales_analytics import (
    MISSING_SALES_FIELDS,
    SALES_METRIC_NOTES,
    get_dle_performance,
    get_product_sales_summary,
    get_regional_product_demand,
)
from app.analytics.survey_analytics import get_survey_analytics
from app.routers.validators import normalize_and_validate_enum
from app.schemas.analytics import (
    DLEPerformanceResponse,
    ProductSalesResponse,
    RegionalDemandResponse,
    SurveyAnalyticsResponse,
)

# APIRouter groups related endpoints under '/analytics' instead of crowding main.py.
router = APIRouter(prefix="/analytics", tags=["Analytics"])


@router.get("/regional", response_model=RegionalDemandResponse)
def regional_demand(
    location: str | None = Query(
        default=None,
        description="Optional location filter (e.g., Nalgonda, Warangal)",
    ),
):
    """Return top-demand products grouped by location."""
    clean_location = normalize_and_validate_enum(location, VALID_LOCATIONS, "location")
    items = get_regional_product_demand(clean_location)
    return RegionalDemandResponse(
        location_filter=clean_location,
        is_synthetic_data=True,
        items=items,
        metric_notes=SALES_METRIC_NOTES,
        missing_schema_fields=MISSING_SALES_FIELDS,
    )


@router.get("/products", response_model=ProductSalesResponse)
def product_sales():
    """Return all-time sales transaction counts and revenue for every product."""
    items = get_product_sales_summary()
    return ProductSalesResponse(
        is_synthetic_data=True,
        items=items,
        metric_notes=SALES_METRIC_NOTES,
        missing_schema_fields=MISSING_SALES_FIELDS,
    )


@router.get("/dle-performance", response_model=DLEPerformanceResponse)
def dle_performance(
    location: str | None = Query(
        default=None,
        description="Optional location filter for Admin DLE performance view",
    ),
):
    """Return all-time sales performance for DLEs (optionally filtered by location)."""
    clean_location = normalize_and_validate_enum(location, VALID_LOCATIONS, "location")
    items = get_dle_performance(clean_location)
    return DLEPerformanceResponse(
        location_filter=clean_location,
        is_synthetic_data=True,
        items=items,
        metric_notes=SALES_METRIC_NOTES,
        missing_schema_fields=MISSING_SALES_FIELDS,
    )


@router.get("/surveys", response_model=SurveyAnalyticsResponse)
def survey_analytics(
    location: str | None = Query(
        default=None,
        description="Optional location filter for survey counts",
    ),
):
    """Return survey counts overall, by location, and by language."""
    clean_location = normalize_and_validate_enum(location, VALID_LOCATIONS, "location")
    result = get_survey_analytics(clean_location)
    return SurveyAnalyticsResponse(
        is_synthetic_data=True,
        **result,
    )
