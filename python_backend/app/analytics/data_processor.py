from pathlib import Path

import pandas as pd

# Approved enum values for our prototype (keep aligned with Java enums).
VALID_LOCATIONS = {"Nalgonda", "Warangal", "Karimnagar", "Guntur"}
VALID_LANGUAGES = {"Telugu", "Hindi", "English"}

# Path to python_backend/app/data/
DATA_DIR = Path(__file__).resolve().parent.parent / "data"


def load_sales_csv(file_path: Path | str) -> pd.DataFrame:
    """Read synthetic sales records from a CSV file into a Pandas DataFrame."""
    return pd.read_csv(file_path)


def load_surveys_json(file_path: Path | str) -> pd.DataFrame:
    """
    Read synthetic survey records from a JSON file into a Pandas DataFrame.
    dtype={'PersonPhoneNo': str} keeps phone numbers as text instead of numbers.
    """
    return pd.read_json(file_path, dtype={"PersonPhoneNo": str})


def _normalize_text_column(series: pd.Series) -> pd.Series:
    """Trim extra spaces and convert text to Title Case (e.g., ' telugu ' -> 'Telugu')."""
    return series.astype("string").str.strip().str.title()


def clean_sales_data(raw_df: pd.DataFrame) -> tuple[pd.DataFrame, dict]:
    """
    Validate and clean synthetic SalesDB data.
    Returns (clean_df, quality_report).
    """
    df = raw_df.copy()
    total_rows = len(df)

    # 1. Count missing values per column before cleaning.
    missing_before = df.isna().sum().to_dict()

    # 2. Clean text/enum columns so extra spaces or lowercase don't cause false mismatches.
    df["Location"] = _normalize_text_column(df["Location"])
    df["Language"] = _normalize_text_column(df["Language"])
    df["ProductDescription"] = df["ProductDescription"].astype("string").str.strip()

    # 3. Safely convert numeric columns; invalid text becomes NaN ('coerce').
    df["SaleId"] = pd.to_numeric(df["SaleId"], errors="coerce")
    df["UserId"] = pd.to_numeric(df["UserId"], errors="coerce")
    df["ProductId"] = pd.to_numeric(df["ProductId"], errors="coerce")
    df["SellingPrice"] = pd.to_numeric(df["SellingPrice"], errors="coerce")

    # 4. Identify rows with missing required fields or invalid values.
    has_missing = df[
        ["SaleId", "UserId", "Language", "Location", "ProductId", "SellingPrice"]
    ].isna().any(axis=1)
    invalid_price = df["SellingPrice"].fillna(0) <= 0
    invalid_location = ~df["Location"].isin(VALID_LOCATIONS)
    invalid_language = ~df["Language"].isin(VALID_LANGUAGES)

    invalid_mask = has_missing | invalid_price | invalid_location | invalid_language
    invalid_rows_count = int(invalid_mask.sum())

    # Keep only valid rows for duplicate checking and analytics.
    valid_df = df[~invalid_mask].copy()

    # 5. Identify and remove duplicate SaleId records (keep the first occurrence).
    duplicate_mask = valid_df.duplicated(subset=["SaleId"], keep="first")
    duplicate_rows_count = int(duplicate_mask.sum())
    clean_df = valid_df[~duplicate_mask].copy()

    # 6. Convert ID columns from float (caused by NaN handling) back to clean integers.
    for col in ["SaleId", "UserId", "ProductId"]:
        clean_df[col] = clean_df[col].astype(int)

    quality_report = {
        "total_rows": total_rows,
        "missing_values_per_column": {k: int(v) for k, v in missing_before.items()},
        "invalid_rows_removed": invalid_rows_count,
        "duplicate_rows_removed": duplicate_rows_count,
        "clean_rows_remaining": len(clean_df),
    }
    return clean_df, quality_report


def clean_surveys_data(raw_df: pd.DataFrame) -> tuple[pd.DataFrame, dict]:
    """
    Validate and clean synthetic SurveyDB data.
    Returns (clean_df, quality_report).
    """
    df = raw_df.copy()
    total_rows = len(df)

    # 1. Count missing values per column before cleaning.
    missing_before = df.isna().sum().to_dict()

    # 2. Clean text/enum fields.
    df["PersonName"] = df["PersonName"].astype("string").str.strip()
    df["PersonPhoneNo"] = df["PersonPhoneNo"].astype("string").str.strip()
    df["Location"] = _normalize_text_column(df["Location"])
    df["Language"] = _normalize_text_column(df["Language"])
    df["SurveyId"] = pd.to_numeric(df["SurveyId"], errors="coerce")

    # 3. Validate required fields, 10-digit phone format, and approved enums.
    has_missing = df[
        ["SurveyId", "PersonName", "PersonPhoneNo", "Location", "Language"]
    ].isna().any(axis=1)
    empty_name = df["PersonName"].fillna("") == ""
    invalid_phone = ~df["PersonPhoneNo"].fillna("").str.fullmatch(r"\d{10}")
    invalid_location = ~df["Location"].isin(VALID_LOCATIONS)
    invalid_language = ~df["Language"].isin(VALID_LANGUAGES)

    invalid_mask = (
        has_missing | empty_name | invalid_phone | invalid_location | invalid_language
    )
    invalid_rows_count = int(invalid_mask.sum())

    valid_df = df[~invalid_mask].copy()

    # 4. Detect duplicates: same SurveyId OR same PersonPhoneNo surveyed twice.
    duplicate_id_mask = valid_df.duplicated(subset=["SurveyId"], keep="first")
    duplicate_phone_mask = valid_df.duplicated(subset=["PersonPhoneNo"], keep="first")
    duplicate_mask = duplicate_id_mask | duplicate_phone_mask
    duplicate_rows_count = int(duplicate_mask.sum())

    clean_df = valid_df[~duplicate_mask].copy()
    clean_df["SurveyId"] = clean_df["SurveyId"].astype(int)

    quality_report = {
        "total_rows": total_rows,
        "missing_values_per_column": {k: int(v) for k, v in missing_before.items()},
        "invalid_rows_removed": invalid_rows_count,
        "duplicate_rows_removed": duplicate_rows_count,
        "clean_rows_remaining": len(clean_df),
    }
    return clean_df, quality_report


def group_sales_by_product_and_location(clean_sales_df: pd.DataFrame) -> pd.DataFrame:
    """
    Group clean sales records by Location and ProductId.
    Note: Because SalesDB currently has no Quantity column, 'transaction_count'
    counts rows (transactions), not physical units sold.
    """
    grouped = (
        clean_sales_df.groupby(["Location", "ProductId"], as_index=False)
        .agg(
            transaction_count=("SaleId", "count"),
            total_selling_price=("SellingPrice", "sum"),
            avg_selling_price=("SellingPrice", "mean"),
        )
        .sort_values(
            by=["Location", "transaction_count", "total_selling_price"],
            ascending=[True, False, False],
        )
    )
    grouped["avg_selling_price"] = grouped["avg_selling_price"].round(2)
    return grouped


if __name__ == "__main__":
    # Quick local run to inspect data cleaning and grouping output.
    raw_sales = load_sales_csv(DATA_DIR / "synthetic_sales.csv")
    clean_sales, sales_report = clean_sales_data(raw_sales)
    grouped_sales = group_sales_by_product_and_location(clean_sales)

    print("=== SALES QUALITY REPORT ===")
    print(sales_report)
    print("\n=== CLEAN SALES BY LOCATION & PRODUCT ===")
    print(grouped_sales.to_string(index=False))

    raw_surveys = load_surveys_json(DATA_DIR / "synthetic_surveys.json")
    clean_surveys, surveys_report = clean_surveys_data(raw_surveys)

    print("\n=== SURVEYS QUALITY REPORT ===")
    print(surveys_report)
    print("\n=== CLEAN SURVEYS ===")
    print(clean_surveys.to_string(index=False))
