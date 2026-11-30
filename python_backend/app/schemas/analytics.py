from pydantic import BaseModel


class RegionalDemandItem(BaseModel):
    location: str
    product_id: int
    product_name: str
    category_name: str
    current_stock: int
    transaction_count: int
    sales_revenue: float
    avg_selling_price: float


class RegionalDemandResponse(BaseModel):
    location_filter: str | None
    is_synthetic_data: bool
    items: list[RegionalDemandItem]
    metric_notes: dict[str, str]
    missing_schema_fields: list[str]


class ProductSalesItem(BaseModel):
    product_id: int
    product_name: str
    category_name: str
    catalog_price: float
    current_stock: int
    transaction_count: int
    sales_revenue: float
    avg_selling_price: float


class ProductSalesResponse(BaseModel):
    is_synthetic_data: bool
    items: list[ProductSalesItem]
    metric_notes: dict[str, str]
    missing_schema_fields: list[str]


class DLEPerformanceItem(BaseModel):
    user_id: int
    user_name: str
    location: str
    language: str
    transaction_count: int
    sales_revenue: float
    avg_sale_value: float


class DLEPerformanceResponse(BaseModel):
    location_filter: str | None
    is_synthetic_data: bool
    items: list[DLEPerformanceItem]
    metric_notes: dict[str, str]
    missing_schema_fields: list[str]


class SurveyBreakdownItem(BaseModel):
    survey_count: int


class SurveyByLocationItem(SurveyBreakdownItem):
    location: str


class SurveyByLanguageItem(SurveyBreakdownItem):
    language: str


class SurveyAnalyticsResponse(BaseModel):
    location_filter: str | None
    is_synthetic_data: bool
    total_surveys: int
    by_location: list[SurveyByLocationItem]
    by_language: list[SurveyByLanguageItem]
    previous_month_surveys: int | None
    surveys_by_dle: list[dict] | None
    missing_schema_fields: list[str]
