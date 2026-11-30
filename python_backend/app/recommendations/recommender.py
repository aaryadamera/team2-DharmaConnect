import pandas as pd

from app.analytics.prototype_db import get_prototype_connection

# Transparent rule-based weights (total = 1.00).
# No ML library is needed yet because our dataset is small and rules are easy to explain.
SCORING_WEIGHTS = {
    "regional_demand": 0.50,
    "dle_product_history": 0.20,
    "dle_category_affinity": 0.10,
    "stock_availability": 0.20,
}

# Target stock level used to scale the stock availability score up to 1.0.
TARGET_HEALTHY_STOCK = 50


def _fetch_catalog_products() -> pd.DataFrame:
    """Fetch all products joined with their category names from the prototype SQL DB."""
    sql = """
        SELECT
            p.ProductId AS product_id,
            p.ProductName AS product_name,
            p.CategoryId AS category_id,
            c.CategoryName AS category_name,
            p.Stock AS stock,
            p.Price AS price
        FROM ProductDB p
        INNER JOIN ProductCatalog c ON p.CategoryId = c.CategoryId
    """
    with get_prototype_connection() as conn:
        return pd.read_sql_query(sql, conn)


def _fetch_location_demand(location: str) -> dict[int, int]:
    """Return {product_id: transaction_count} for a specific location."""
    sql = """
        SELECT
            ProductId AS product_id,
            COUNT(SaleId) AS sale_count
        FROM SalesDB
        WHERE Location = ?
        GROUP BY ProductId
    """
    with get_prototype_connection() as conn:
        df = pd.read_sql_query(sql, conn, params=(location,))

    return dict(zip(df["product_id"], df["sale_count"]))


def _fetch_dle_history(user_id: int) -> tuple[dict[int, int], set[int]]:
    """
    Return the DLE's past sales counts per product and the set of CategoryIds
    they have previously sold.
    """
    sql = """
        SELECT
            s.ProductId AS product_id,
            p.CategoryId AS category_id,
            COUNT(s.SaleId) AS sale_count
        FROM SalesDB s
        INNER JOIN ProductDB p ON s.ProductId = p.ProductId
        WHERE s.UserId = ?
        GROUP BY s.ProductId, p.CategoryId
    """
    with get_prototype_connection() as conn:
        df = pd.read_sql_query(sql, conn, params=(user_id,))

    product_counts = dict(zip(df["product_id"], df["sale_count"]))
    sold_categories = set(df["category_id"].tolist())
    return product_counts, sold_categories


def _build_reason(
    location: str,
    loc_sales: int,
    dle_sales: int,
    category_match: bool,
    category_name: str,
    stock: int,
) -> str:
    """Create a clear, human-readable explanation for why a product was recommended."""
    reasons = []
    if loc_sales > 0:
        reasons.append(f"Popular in {location} ({loc_sales} sales)")
    else:
        reasons.append(f"New opportunity in {location}")

    if dle_sales > 0:
        reasons.append(f"proven in your history ({dle_sales} sales)")
    elif category_match:
        reasons.append(f"matches your past {category_name} sales")

    reasons.append(f"{stock} units in stock")
    return "; ".join(reasons)


def recommend_products(
    user_id: int,
    location: str,
    limit: int = 3,
) -> list[dict]:
    """
    Score and rank in-stock products using rule-based weighted scoring:
    - Regional demand in the DLE's location (0.50)
    - DLE's personal product sales history (0.20)
    - DLE's category affinity (0.10)
    - Stock availability (0.20)
    Out-of-stock products (Stock <= 0) are excluded.
    """
    products_df = _fetch_catalog_products()
    location_counts = _fetch_location_demand(location)
    dle_counts, sold_categories = _fetch_dle_history(user_id)

    max_loc_sales = max(location_counts.values(), default=0)
    max_dle_sales = max(dle_counts.values(), default=0)

    scored_items = []
    for _, row in products_df.iterrows():
        stock = int(row["stock"])
        # Exclude out-of-stock products so DLEs are only recommended items they can sell.
        if stock <= 0:
            continue

        product_id = int(row["product_id"])
        category_id = int(row["category_id"])
        category_name = str(row["category_name"])

        loc_sales = int(location_counts.get(product_id, 0))
        dle_sales = int(dle_counts.get(product_id, 0))
        category_match = category_id in sold_categories

        # Normalize each signal between 0.0 and 1.0, then multiply by its weight.
        regional_score = (loc_sales / max_loc_sales) if max_loc_sales > 0 else 0.0
        dle_product_score = (dle_sales / max_dle_sales) if max_dle_sales > 0 else 0.0
        category_score = 1.0 if category_match else 0.0
        stock_score = min(stock / TARGET_HEALTHY_STOCK, 1.0)

        total_score = (
            regional_score * SCORING_WEIGHTS["regional_demand"]
            + dle_product_score * SCORING_WEIGHTS["dle_product_history"]
            + category_score * SCORING_WEIGHTS["dle_category_affinity"]
            + stock_score * SCORING_WEIGHTS["stock_availability"]
        )

        reason = _build_reason(
            location=location,
            loc_sales=loc_sales,
            dle_sales=dle_sales,
            category_match=category_match,
            category_name=category_name,
            stock=stock,
        )

        scored_items.append(
            {
                "product_id": product_id,
                "product_name": str(row["product_name"]),
                "category_name": category_name,
                "score": round(total_score, 2),
                "reason": reason,
            }
        )

    # Sort highest score first, then by product_id for deterministic tie-breaking.
    scored_items.sort(key=lambda item: (-item["score"], item["product_id"]))
    return scored_items[:limit]
