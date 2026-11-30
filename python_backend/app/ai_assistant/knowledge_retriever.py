import json

import pandas as pd

from app.analytics.data_processor import DATA_DIR
from app.analytics.prototype_db import get_prototype_connection

KNOWLEDGE_FILE = DATA_DIR / "approved_product_knowledge.json"


def load_approved_knowledge() -> list[dict]:
    """Load the approved product knowledge JSON file."""
    with open(KNOWLEDGE_FILE, "r", encoding="utf-8") as file:
        return json.load(file)


def _get_live_product_row(product_id: int) -> dict | None:
    """Fetch current Price and Stock from ProductDB so the pitch reflects real availability."""
    sql = """
        SELECT
            ProductId AS product_id,
            ProductName AS product_name,
            Stock AS stock,
            Price AS price
        FROM ProductDB
        WHERE ProductId = ?
    """
    with get_prototype_connection() as conn:
        df = pd.read_sql_query(sql, conn, params=(product_id,))

    if df.empty:
        return None
    return df.iloc[0].to_dict()


def retrieve_product_context(
    product_id: int,
    customer_question: str | None = None,
) -> dict | None:
    """
    RAG Retrieval Step:
    Look up the approved knowledge record for 'product_id' and combine it
    with live catalog Stock and Price. Returns None if product_id is unknown.
    """
    knowledge_items = load_approved_knowledge()
    matched_knowledge = next(
        (item for item in knowledge_items if item["product_id"] == product_id),
        None,
    )
    if matched_knowledge is None:
        return None

    live_row = _get_live_product_row(product_id)
    price = float(live_row["price"]) if live_row else float(matched_knowledge["approved_price_inr"])
    stock = int(live_row["stock"]) if live_row else 0

    # Format retrieved facts as clean bullet points to pass into the LLM prompt.
    facts = [
        f"Product Name: {matched_knowledge['product_name']}",
        f"Category: {matched_knowledge['category']}",
        f"Approved Catalog Price: Rs. {price:.2f}",
        f"Current Stock: {stock} units ({'In Stock' if stock > 0 else 'Out of Stock'})",
    ]
    for spec in matched_knowledge["approved_specs"]:
        facts.append(f"Approved Spec: {spec}")
    for benefit in matched_knowledge["approved_benefits"]:
        facts.append(f"Approved Benefit: {benefit}")
    facts.append(f"Usage: {matched_knowledge['usage_instructions']}")
    facts.append(f"Restriction: {matched_knowledge['safety_notes']}")

    # Simple keyword relevance check if the customer asked a question.
    if customer_question:
        question_words = {word.lower().strip("?.,!") for word in customer_question.split() if len(word) > 3}
        relevant_facts = [
            fact for fact in facts
            if any(word in fact.lower() for word in question_words)
        ]
        # Keep core product identity + any question-matched facts.
        if relevant_facts:
            core_facts = facts[:4]
            facts = list(dict.fromkeys(core_facts + relevant_facts + [facts[-1]]))

    return {
        "product_id": product_id,
        "product_name": matched_knowledge["product_name"],
        "facts": facts,
    }
