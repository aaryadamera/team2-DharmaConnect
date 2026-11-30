import sqlite3
from contextlib import contextmanager

import pandas as pd

from app.analytics.data_processor import (
    DATA_DIR,
    clean_sales_data,
    clean_surveys_data,
    load_sales_csv,
    load_surveys_json,
)


@contextmanager
def get_prototype_connection():
    """
    Create a temporary in-memory SQLite database loaded with our synthetic
    datasets so we can write and test real SQL queries (JOIN, GROUP BY, SUM).

    Note: This is NOT a separate competing database. In Phase 6, we will swap
    this helper to use Member 2's approved read-only PostgreSQL connection.
    """
    conn = sqlite3.connect(":memory:")
    try:
        # Load reference tables matching the exact agreed schema.
        categories_df = pd.read_csv(DATA_DIR / "synthetic_categories.csv")
        products_df = pd.read_csv(DATA_DIR / "synthetic_products.csv")
        users_df = pd.read_csv(DATA_DIR / "synthetic_users.csv")

        # Load and clean SalesDB and SurveyDB using our Phase 2 Pandas functions.
        raw_sales = load_sales_csv(DATA_DIR / "synthetic_sales.csv")
        clean_sales_df, _ = clean_sales_data(raw_sales)

        raw_surveys = load_surveys_json(DATA_DIR / "synthetic_surveys.json")
        clean_surveys_df, _ = clean_surveys_data(raw_surveys)

        # Write each DataFrame as an in-memory SQL table using exact team table names.
        categories_df.to_sql("ProductCatalog", conn, index=False, if_exists="replace")
        products_df.to_sql("ProductDB", conn, index=False, if_exists="replace")
        users_df.to_sql("UserDB", conn, index=False, if_exists="replace")
        clean_sales_df.to_sql("SalesDB", conn, index=False, if_exists="replace")
        clean_surveys_df.to_sql("SurveyDB", conn, index=False, if_exists="replace")

        yield conn
    finally:
        conn.close()
