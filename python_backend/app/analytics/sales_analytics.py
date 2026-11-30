import pandas as pd

from app.analytics.prototype_db import get_prototype_connection

# Clear explanations of metrics and pending schema fields returned with sales analytics.
SALES_METRIC_NOTES = {
    "transaction_count": "Number of rows in SalesDB. Does NOT equal units sold because Quantity is missing.",
    "sales_revenue": "SUM(SellingPrice) from SalesDB. Represents gross selling value, NOT DLE earnings or profit.",
    "units_sold": "Unavailable until SalesDB.Quantity is approved by Member 2.",
    "dle_earnings": "Unavailable until DLE margin/commission fields are approved by Member 2.",
    "business_profit": "Unavailable until CostPrice and expense fields are approved by Member 2.",
    "monthly_trends": "Unavailable until SalesDB.SaleDate is approved by Member 2.",
}

MISSING_SALES_FIELDS = [
    "SalesDB.SaleDate (needed for monthly sales trends & previous-month DLE tracking)",
    "SalesDB.Quantity (needed for actual units sold)",
    "CostPrice / DLEMargin (needed for DLE earnings and business profit)",
]


def get_regional_product_demand(location: str | None = None) -> list[dict]:
    """
    Use SQL JOIN + GROUP BY to rank top-demand products in a selected location
    (or across all locations if location is None).
    """
    base_sql = """
        SELECT
            s.Location AS location,
            p.ProductId AS product_id,
            p.ProductName AS product_name,
            c.CategoryName AS category_name,
            p.Stock AS current_stock,
            COUNT(s.SaleId) AS transaction_count,
            ROUND(SUM(s.SellingPrice), 2) AS sales_revenue,
            ROUND(AVG(s.SellingPrice), 2) AS avg_selling_price
        FROM SalesDB s
        INNER JOIN ProductDB p ON s.ProductId = p.ProductId
        INNER JOIN ProductCatalog c ON p.CategoryId = c.CategoryId
    """

    params: tuple = ()
    if location is not None:
        base_sql += " WHERE s.Location = ? "
        params = (location,)

    base_sql += """
        GROUP BY s.Location, p.ProductId, p.ProductName, c.CategoryName, p.Stock
        ORDER BY s.Location ASC, transaction_count DESC, sales_revenue DESC
    """

    with get_prototype_connection() as conn:
        df = pd.read_sql_query(base_sql, conn, params=params)

    return df.to_dict(orient="records")


def get_product_sales_summary() -> list[dict]:
    """
    Use LEFT JOIN + GROUP BY to compute total sales revenue and transaction count
    for every product in ProductDB (including products with 0 sales).
    """
    sql = """
        SELECT
            p.ProductId AS product_id,
            p.ProductName AS product_name,
            c.CategoryName AS category_name,
            p.Price AS catalog_price,
            p.Stock AS current_stock,
            COUNT(s.SaleId) AS transaction_count,
            ROUND(COALESCE(SUM(s.SellingPrice), 0), 2) AS sales_revenue,
            ROUND(COALESCE(AVG(s.SellingPrice), 0), 2) AS avg_selling_price
        FROM ProductDB p
        INNER JOIN ProductCatalog c ON p.CategoryId = c.CategoryId
        LEFT JOIN SalesDB s ON p.ProductId = s.ProductId
        GROUP BY p.ProductId, p.ProductName, c.CategoryName, p.Price, p.Stock
        ORDER BY transaction_count DESC, sales_revenue DESC
    """

    with get_prototype_connection() as conn:
        df = pd.read_sql_query(sql, conn)

    return df.to_dict(orient="records")


def get_dle_performance(location: str | None = None) -> list[dict]:
    """
    Use LEFT JOIN + GROUP BY to measure each DLE's all-time sales activity.
    LEFT JOIN ensures DLEs with 0 sales still appear in the Admin report.
    """
    base_sql = """
        SELECT
            u.UserId AS user_id,
            u.UserName AS user_name,
            u.Location AS location,
            u.Language AS language,
            COUNT(s.SaleId) AS transaction_count,
            ROUND(COALESCE(SUM(s.SellingPrice), 0), 2) AS sales_revenue,
            ROUND(COALESCE(AVG(s.SellingPrice), 0), 2) AS avg_sale_value
        FROM UserDB u
        LEFT JOIN SalesDB s ON u.UserId = s.UserId
    """

    params: tuple = ()
    if location is not None:
        base_sql += " WHERE u.Location = ? "
        params = (location,)

    base_sql += """
        GROUP BY u.UserId, u.UserName, u.Location, u.Language
        ORDER BY sales_revenue DESC, transaction_count DESC
    """

    with get_prototype_connection() as conn:
        df = pd.read_sql_query(base_sql, conn, params=params)

    return df.to_dict(orient="records")
