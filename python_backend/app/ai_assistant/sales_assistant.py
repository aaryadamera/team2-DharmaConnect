import os
import time
from pathlib import Path

from dotenv import load_dotenv

from app.ai_assistant.knowledge_retriever import retrieve_product_context

# Always point directly to python_backend/.env so Uvicorn finds it from any folder.
ENV_PATH = Path(__file__).resolve().parent.parent.parent / ".env"
DEFAULT_GEMINI_MODEL = "gemini-3.5-flash-lite"
FALLBACK_GEMINI_MODELS = ["gemini-3.1-flash-lite", "gemini-3.7-flash"]


def _build_grounded_prompt(
    product_name: str,
    facts: list[str],
    language: str,
    location: str,
    customer_question: str | None,
    tone: str,
) -> str:
    """
    RAG Augmentation Step:
    Combine strict grounding rules, DLE context, and retrieved product facts
    into one clear prompt for the LLM.
    """
    facts_block = "\n".join(f"- {fact}" for fact in facts)

    if customer_question:
        task_section = (
            f"Customer Question to Answer: {customer_question}\n"
            "Goal: Help the DLE answer this customer question clearly and politely using ONLY the approved facts."
        )
    else:
        task_section = (
            "Task: Write a short, natural, spoken-style sales pitch (4-6 sentences) that a rural woman entrepreneur (DLE) "
            "can speak directly to a village customer. Include: (1) a warm greeting, (2) what the product does in simple words, "
            "(3) one or two approved practical benefits, (4) the exact approved price in Rupees, and (5) a polite closing question."
        )

    return f"""You are a helpful sales assistant for Dharmalife Entrepreneurs (DLEs) in rural India.

STRICT GROUNDING RULES:
1. Use ONLY the APPROVED PRODUCT FACTS listed below.
2. NEVER invent prices, discounts, battery/backup hours, warranty terms, or medical/health cures.
3. Respect every "Restriction" line in the facts.
4. If the customer asks for something not covered in the approved facts, clearly state that this detail is not available in the approved product sheet.
5. Keep sentences short, clear, and respectful ({tone}).

CONTEXT:
- Product: {product_name}
- Village / Location: {location}
- Output Language: {language} (write the entire pitch naturally in {language})
- {task_section}

APPROVED PRODUCT FACTS:
{facts_block}
"""


def _build_fallback_response(
    product_name: str,
    facts: list[str],
    language: str,
    location: str,
    customer_question: str | None,
) -> str:
    """
    Safe zero-hallucination fallback used ONLY when GEMINI_API_KEY is not configured yet.
    """
    summary = " | ".join(facts[:5])
    question_note = f" (Customer asked: '{customer_question}')" if customer_question else ""
    return (
        f"[GEMINI_API_KEY not configured in .env — showing grounded English facts instead of live {language} LLM generation] "
        f"For customers in {location}{question_note}: {product_name} — {summary}."
    )


def generate_grounded_sales_pitch(
    product_id: int,
    language: str,
    location: str,
    customer_question: str | None = None,
    tone: str = "simple and respectful",
) -> dict | None:
    """
    Full 4-Step RAG Flow:
    1 & 2. Retrieve approved facts for product_id.
    3. Build a strictly grounded prompt.
    4. Call Gemini API (or return grounded fallback if GEMINI_API_KEY is not set).
    """
    # Treat empty strings or Swagger's default "string" placeholder as no question (pure pitch mode).
    clean_question = customer_question.strip() if customer_question else None
    if clean_question and clean_question.lower() == "string":
        clean_question = None

    context = retrieve_product_context(
        product_id=product_id,
        customer_question=clean_question,
    )
    if context is None:
        return None

    # Reload .env if present so edits to .env take effect without restarting Uvicorn.
    if ENV_PATH.exists():
        load_dotenv(dotenv_path=ENV_PATH, override=True)

    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    model_name = os.getenv("GEMINI_MODEL", DEFAULT_GEMINI_MODEL).strip() or DEFAULT_GEMINI_MODEL

    has_real_key = bool(api_key) and api_key != "your_gemini_api_key_here"

    if not has_real_key:
        fallback_text = _build_fallback_response(
            product_name=context["product_name"],
            facts=context["facts"],
            language=language,
            location=location,
            customer_question=clean_question,
        )
        return {
            "product_id": context["product_id"],
            "product_name": context["product_name"],
            "language": language,
            "location": location,
            "used_llm": False,
            "model_used": "none (grounded_fallback)",
            "generated_pitch": fallback_text,
            "retrieved_facts": context["facts"],
            "guardrail_note": "Set GEMINI_API_KEY in python_backend/.env to enable live Gemini Telugu/Hindi/English generation.",
        }

    # Import google-genai only when calling the live LLM API.
    from google import genai
    from google.genai import types

    prompt = _build_grounded_prompt(
        product_name=context["product_name"],
        facts=context["facts"],
        language=language,
        location=location,
        customer_question=clean_question,
        tone=tone,
    )

    # Set a 45-second timeout (in milliseconds) so requests never hang indefinitely.
    client = genai.Client(
        api_key=api_key,
        http_options=types.HttpOptions(timeout=45000),
    )

    # Try the configured model first, then lightweight backup models if Google is busy (503/504/404).
    candidate_models = list(dict.fromkeys([model_name] + FALLBACK_GEMINI_MODELS))
    response = None
    active_model = model_name
    last_error = None

    for candidate in candidate_models:
        config_kwargs = {
            "temperature": 0.3,
            "max_output_tokens": 600,
        }
        if "gemini-3" in candidate and "flash-lite" not in candidate:
            config_kwargs["thinking_config"] = types.ThinkingConfig(
                thinking_level=types.ThinkingLevel.LOW
            )
        gen_config = types.GenerateContentConfig(**config_kwargs)

        try:
            response = client.models.generate_content(
                model=candidate,
                contents=prompt,
                config=gen_config,
            )
            active_model = candidate
            break
        except Exception as exc:
            last_error = exc
            error_text = str(exc)
            is_retryable = any(code in error_text for code in ("503", "504", "404", "UNAVAILABLE"))
            if is_retryable:
                time.sleep(0.5)
                continue
            raise

    if response is None and last_error is not None:
        raise last_error

    return {
        "product_id": context["product_id"],
        "product_name": context["product_name"],
        "language": language,
        "location": location,
        "used_llm": True,
        "model_used": active_model,
        "generated_pitch": (response.text or "").strip(),
        "retrieved_facts": context["facts"],
        "guardrail_note": "Generated strictly from approved_product_knowledge.json and ProductDB.",
    }
