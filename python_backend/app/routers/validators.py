from fastapi import HTTPException


def normalize_and_validate_enum(
    value: str | None,
    allowed_values: set[str],
    field_name: str,
) -> str | None:
    """
    Trim whitespace, convert to Title Case, and verify the value belongs to
    an approved enum set. Raises HTTP 400 if invalid.
    """
    if value is None:
        return None
    normalized = value.strip().title()
    if normalized not in allowed_values:
        allowed_text = ", ".join(sorted(allowed_values))
        raise HTTPException(
            status_code=400,
            detail=f"Invalid {field_name} '{value}'. Allowed values: {allowed_text}",
        )
    return normalized
