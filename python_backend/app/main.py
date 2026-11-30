from fastapi import FastAPI

from app.routers import ai_assistant, analytics, recommendations

# Create the main FastAPI application object.
# The title and version appear automatically in the Swagger documentation (/docs).
app = FastAPI(
    title="DharmaConnect Python Intelligence API",
    version="0.4.0",
)

# Register modular routers so main.py stays clean and easy to read.
app.include_router(analytics.router)
app.include_router(recommendations.router)
app.include_router(ai_assistant.router)


@app.get("/health")
def health_check():
    """Return a simple JSON response confirming the Python service is running."""
    return {
        "status": "ok",
        "service": "dharmaconnect-python-ai",
    }
