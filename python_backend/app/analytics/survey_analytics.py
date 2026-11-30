import pandas as pd

from app.analytics.prototype_db import get_prototype_connection

MISSING_SURVEY_FIELDS = [
    "SurveyDB.UserId (needed to count surveys per DLE)",
    "SurveyDB.SurveyDate (needed to count surveys during the previous month)",
]


def get_survey_analytics(location: str | None = None) -> dict:
    """
    Compute total survey counts and breakdowns by location and language using SQL.
    Previous-month and per-DLE counts are flagged as unavailable until schema fields exist.
    """
    params: tuple = ()
    where_clause = ""
    if location is not None:
        where_clause = " WHERE Location = ? "
        params = (location,)

    total_sql = f"""
        SELECT COUNT(SurveyId) AS total_surveys
        FROM SurveyDB
        {where_clause}
    """

    by_location_sql = f"""
        SELECT
            Location AS location,
            COUNT(SurveyId) AS survey_count
        FROM SurveyDB
        {where_clause}
        GROUP BY Location
        ORDER BY survey_count DESC, Location ASC
    """

    by_language_sql = f"""
        SELECT
            Language AS language,
            COUNT(SurveyId) AS survey_count
        FROM SurveyDB
        {where_clause}
        GROUP BY Language
        ORDER BY survey_count DESC, Language ASC
    """

    with get_prototype_connection() as conn:
        total_df = pd.read_sql_query(total_sql, conn, params=params)
        location_df = pd.read_sql_query(by_location_sql, conn, params=params)
        language_df = pd.read_sql_query(by_language_sql, conn, params=params)

    total_surveys = int(total_df["total_surveys"].iloc[0])

    return {
        "location_filter": location,
        "total_surveys": total_surveys,
        "by_location": location_df.to_dict(orient="records"),
        "by_language": language_df.to_dict(orient="records"),
        "previous_month_surveys": None,
        "surveys_by_dle": None,
        "missing_schema_fields": MISSING_SURVEY_FIELDS,
    }
